#!/bin/bash
# Checking for dead links using lychee (https://github.com/lycheeverse/lychee)
# Notes:
# - lychee is run on built artifacts instead of raw Markdown for maximum compatibility
# - the script requires `nc` to exist to wait for yarn serve to finish loading
# - the script downloads lychee for Linux or macOS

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
  echo "lychee not found. Attempting to download..."

  # Create a directory for lychee
  mkdir -p "$lychee_dir"

  # Detect the operating system
  if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    echo "Detected macOS. We recommend installing Lychee using Homebrew:"
    echo "brew install lychee"
    echo "If you prefer to continue with manual download, press Enter. Otherwise, press Ctrl+C to exit and install via Homebrew."
    read -r
    
    lychee_url="https://github.com/lycheeverse/lychee/releases/download/v0.13.0/lychee-v0.13.0-x86_64-apple-darwin.tar.gz"
  elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    lychee_url="https://github.com/lycheeverse/lychee/releases/download/v0.13.0/lychee-v0.13.0-x86_64-unknown-linux-gnu.tar.gz"
  else
    echo "Unsupported operating system. Please install Lychee manually."
    exit 1
  fi

  # Download and extract lychee
  if ! curl -L "$lychee_url" -o "$lychee_dir/lychee.tar.gz"; then
    echo "Failed to download Lychee. Please check your internet connection or install Lychee manually."
    exit 1
  fi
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