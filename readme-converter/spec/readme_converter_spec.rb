require 'rspec'
require 'readme_converter'

describe ReadmeConverter do
  let(:api_key) {'somekey'}
  subject {ReadmeConverter.new(api_key)}

  describe '.replace_internal_href' do
    it 'changes from readme link to docusarus link' do
      string = "This is [some](doc:some-link) link to another [page](doc:page-2)"
      expected = "This is [some](some-link.md) link to another [page](page-2.md)"
      expect(subject.replace_internal_href(string)).to eq expected
    end
  end

  describe 'image block' do
    let (:block) {
      <<~STRING
        [block:image]
        { "images": [ {
          "image": [
            "https://files.readme.io/44ac68b-Untitled.png",
            "Untitled.png",
            1092,
            87,
            "#f4f5cb"
          ] } ] }
        [/block]
      STRING
    }

    before do
      allow_any_instance_of(ImageBlockReplacer).to receive(:download_image).and_return '44ac68b-Untitled.png'
    end


    describe '#scan' do
      let (:doc_body) {
        <<~STRING
        String 1
        #{block}
        String 2
        #{block}
        STRING
      }
      let (:expected) {
        <<~STRING
        String 1
        ![](https://cdn.holistics.io/docs/readme/44ac68b-Untitled.png)

        String 2
        ![](https://cdn.holistics.io/docs/readme/44ac68b-Untitled.png)

        STRING
      }

      it 'works' do
        ans = ImageBlockReplacer.scan(doc_body)
        expect(ans.strip).to eq expected.strip
      end
    end

    describe '.get_markdown' do
      let(:expected) {
        '![](https://cdn.holistics.io/docs/readme/44ac68b-Untitled.png)'
      }

      let (:subject) {
        ImageBlockReplacer.new(block).get_markdown
      }

      it 'replaces with the correct markdown' do
        expect(subject).to eq expected
      end
    end
  end

  describe 'code block' do
    let (:block) {
      <<~STRING
        [block:code]
        {
          "codes": [
            {
              "code": "SELECT DISTINCT(field_name)\\nFROM dataset.datamodel.table_name\\nWHERE <permission_rules>",
              "language": "sql"
            }
          ]
        }
        [/block]
      STRING
    }

    let(:block_md) {
      <<~STRING
        ```sql
        SELECT DISTINCT(field_name)
        FROM dataset.datamodel.table_name
        WHERE <permission_rules>
        ```
      STRING
    }

    describe '.get_markdown' do

      let (:subject) {
        CodeBlockReplacer.new(block).get_markdown
      }

      it 'replaces with the correct markdown' do
        expect(subject).to eq block_md
      end
    end
  end

  describe 'api header block' do
    let (:block) {
      <<~STRING
        [block:api-header]
        {
          "title": "Some heading"
        }
        [/block]
      STRING
    }

    let(:block_md) {
      '# Some heading'
    }

    describe '.get_markdown' do

      let (:subject) {
        ApiHeaderBlockReplacer.new(block).get_markdown
      }

      it 'replaces with the correct markdown' do
        expect(subject).to eq block_md
      end
    end
  end

end