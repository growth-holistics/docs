#!/bin/bash
# Checking for dead links using lychee (https://github.com/lycheeverse/lychee)
# Notes:
# - lychee is ran on built artifacts instead of raw Markdown for maximum compability
# - the script requires `nc` to exist to wait for yarn serve to finish loading
# - the script downnloads lychee for linux. For MacOS, pls install manually

# Function to clean up background process on exit
cleanup() {
  echo "Terminating background process..."
  kill "$bg_pid" 2>/dev/null
  exit
}

# Trap Ctrl-C (SIGINT) to run cleanup
trap cleanup SIGINT

# Set the directory for lychee
lychee_dir="./lychee"
lychee_binary="$lychee_dir/lychee"

# Check if the lychee binary exists
if ! [ -x "$lychee_binary" ]; then
  echo "lychee not found. Downloading..."

  # Create a directory for lychee
  mkdir -p "$lychee_dir"

  # Download and extract lychee
  wget -q https://github.com/lycheeverse/lychee/releases/download/lychee-v0.16.1/lychee-x86_64-unknown-linux-gnu.tar.gz -O "$lychee_dir/lychee.tar.gz"
  tar -xzf "$lychee_dir/lychee.tar.gz" -C "$lychee_dir"
  chmod +x "$lychee_binary"
  rm "$lychee_dir/lychee.tar.gz"
else
  echo "Using existing lychee."
fi

# Run yarn build and yarn serve in the background
yarn build && yarn serve &
bg_pid=$!

# Wait for port 3000 to become available
echo "Waiting for server to start on port 3000..."
while ! nc -z localhost 3000; do
  sleep 1
done
echo "Server is up on port 3000."

# Run the link checker
"$lychee_binary" --base http://localhost:3000 --exclude "algolia.net" '**/*.html'
cleanup

# Wait for the background process to finish before exiting
wait "$bg_pid"
