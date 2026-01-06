block control-buttons: VizBlock {
    label: 'Country and Country Icon'
    viz: MarkdownViz {
      dataset: ecommerce_vux
      calculation continent_icon {
        label: 'Continent Icon'
        formula: @aql case(
    when: countries.continent_name is 'Asia', then: '🌏',
    when: countries.continent_name is 'North America', then: '🌎',
    when: countries.continent_name is 'Europe', then: '🌍',
    when: countries.continent_name is 'Oceania', then: '🌏',
    else: '🌎'
);;
        calc_type: 'dimension'
        data_type: 'text'
        model: countries
      }
      calculation country_icon {
        label: 'Country Icon'
        formula: @aql case(
    when: countries.name is 'Australia', then: '🇦🇺',
    when: countries.name is 'France', then: '🇫🇷',
    when: countries.name is 'Germany', then: '🇩🇪',
    when: countries.name is 'India', then: '🇮🇳',
    when: countries.name is 'Indonesia', then: '🇮🇩',
    when: countries.name is 'Korea', then: '🇰🇷',
    when: countries.name is 'Singapore', then: '🇸🇬',
    when: countries.name is 'United Kingdom', then: '🇬🇧',
    when: countries.name is 'United States', then: '🇺🇸',
    when: countries.name is 'Vietnam', then: '🇻🇳',
    else: '🌎'
);;
        calc_type: 'dimension'
        data_type: 'text'
        model: countries
      }
      filter {
        field: r(countries.name)
        operator: 'is'
        value: [
          'United States',
          'Vietnam',
          'Singapore',
          'Germany'
        ]
      }
      rows: [
        VizFieldFull {
          label: 'Country'
          ref: r(countries.name)
          format {
            type: 'text'
          }
        },
        VizFieldFull {
          ref: ref('countries', 'country_icon')
          format {
            type: 'text'
          }
        }
      ]
      content: @md <style>
  .country-selector {
    display: flex;
    gap: 1rem;
    padding: 1rem;
    flex-wrap: wrap;
  }

  .country-card {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
    padding: 1.25rem 1.5rem;
    background: #FFFFFF;
    border: 2px solid #E5E7EB;
    border-radius: 12px;
    cursor: pointer;
    transition: all 0.15s ease;
    min-width: 120px;
    text-align: center;
  }

  .country-card:hover {
    border-color: #3B82F6;
    background: #F8FAFC;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(59, 130, 246, 0.15);
  }

  .country-card:active {
    border-color: #1B7CE4;
    background: #EFF6FF;
    transform: translateY(0);
  }


  .h-drill-selected > .country-card {
    border-color: #1B7CE4;
    background: #EFF6FF;
    transform: translateY(0);
  }

  .h-drill-selected > .country-card > .country-label {
    color: #1B7CE4;
  }

  .country-icon {
    font-size: 1.5rem;
    line-height: 1;
  }

  .country-label {
    font-size: 0.9375rem;
    font-weight: 600;
    color: #111827;
  }

  .country-desc {
    font-size: 0.75rem;
    color: #6B7280;
    line-height: 1.3;
  }

  .h-click-trigger { 
    gap: 0.5rem;
  }

</style>

<div class="country-selector">
{% map(rows) %}
  <h-drill row="0" value="{{ Country.raw }}">
  <div class="country-card">
      <span class="country-icon">{{ `Country Icon`.formatted }}</span>
      <span class="country-label">{{ `Country`.formatted }}</span>
  </div>
  </h-drill>
{% end %}
</div>          ;;
      settings {
        show_row_total: true
        show_column_total: true
        aggregate_awareness {
          enabled: true
          debug_comments: true
        }
      }
    }
    settings {
      hide_label: true
    }
  }