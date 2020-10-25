
class ImageBlockReplacer
  attr_accessor :readme_block

  def download_image(url)
    uri = URI.parse(url)
    filename = File.basename(uri.path)

    r = Faraday.get(url)
    if r.status != 200
      puts "Error: #{response.status} - #{JSON.parse(response.body)['message']}"
      return
    end

    dest_filepath = "./image_uploads/#{filename}"
    File.open(dest_filepath, 'wb') {|f| f.write(r.body)}
    filename
  end

  def initialize(readme_block)
    self.readme_block = readme_block
  end

  def get_markdown()
    h = JSON.parse(readme_block.strip[13..-9])

    markdowns = h['images'].map do |image|
      url = image['image'].first
      puts "Downloading image #{url} ..."
      filename = download_image(url)

      cdn_filepath = "https://cdn.holistics.io/docs/readme/#{filename}"

      "![](#{cdn_filepath})"
    end
    markdowns.join("\n")
  end

  def self.scan(body)
    body.gsub /\[block:image\](.+?)\[\/block\]/m do |str|
      puts "Found image block ..."
      ImageBlockReplacer.new(str).get_markdown
    end
  end
end

