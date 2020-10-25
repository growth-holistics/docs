---
title: "Data Format"
id: data-format
---
[block:api-header]
{
  "title": "What is this?"
}
[/block]
When working with tables and charts, you have options to format your data field to suit your display needs, for example: format numbers as currencies, percentage, format dates as weeks, month...
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/b145d93-data_format.png",
        "data_format.png",
        1366,
        768,
        "#f9f9f9"
      ],
      "caption": "data format"
    }
  ]
}
[/block]

[block:api-header]
{
  "title": "How to specify your column/field's data format"
}
[/block]
In Holistics, you can specify a field’s data format in the Visualization panel when exploring a dataset or report. 
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/f0f4f27-change_data_format.png",
        "change_data_format.png",
        1366,
        768,
        "#f9f8f8"
      ],
      "caption": "change data format"
    }
  ]
}
[/block]
Please note that different [Data Types](data-types.md) will have different Data Format.

##Text
Holistics supports 2 text format: **String** and **HTML**. **HTML** is a special format type can read HTML tags in your string field and render the content of that field. You can make use of it to include images in your table, or turn strings into hyper links.

[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/38aeccc-html-format.gif",
        "html-format.gif",
        1364,
        768,
        "#edeeee"
      ]
    }
  ]
}
[/block]
##Number
Holistics supports 2 primary number format: **Normal number** and **Currency**:

###Normal Number
By default, your **number data type** will be using this format (with comma as the thousands separator).
However, you can change it to no format, percent or specify the number of digits after the decimal point.  
[block:image]
{
  "images": [
    {
      "image": [
        "https://files.readme.io/a751fba-number_format_adjust.gif",
        "number_format_adjust.gif",
        1364,
        768,
        "#ededed"
      ]
    }
  ]
}
[/block]
###Currency
Holistics currently supports 27 currencies: 
US Dollar ($) 
Euro (€) 
Yen (¥) 
Pound (£)
Franc (Fr)
Renminbi (元)
Lira (₺)
Won (₩)
RUS Ruble (₽)
IND Rupee (₹)
PAK Rupee (₨)
MEX Peso ($)
PHL Peso (₱)
AUS Dollar (A$)
CAN Dollar (C$)
SGP Dollar (S$)
NZ Dollar (NZ$)
HK Dollar (HK$)
Shekel (₪)
Real (R$)
Krona (kr)
Forint (Ft)
Thai Baht (฿)
Rupiah (Rp)
Ringgit (RM)
VN Dong (VND)
BGD Taka (Tk)


##Date and Date Time
`Date` represents just a Date (no time portion) while `Date Time` shows both a date and time value.
You can change them to week, month, quarter or year as your preference. 


##True/False
A Boolean value of either a True or False. We do not support other formats for this type of data.
