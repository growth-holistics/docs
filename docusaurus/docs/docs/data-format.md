---
title: "Data Format"
---

## What is this?
When working with tables and charts, you have options to format your data field to suit your display needs, for example: format numbers as currencies, percentage, format dates as weeks, month...

![](https://cdn.holistics.io/docs/readme/b145d93-data_format.png)


## How to specify your column/field's data format
In Holistics, you can specify a field’s data format in the Visualization panel when exploring a dataset or report. 

![](https://cdn.holistics.io/docs/readme/f0f4f27-change_data_format.png)

Please note that different [Data Types](data-types.md) will have different Data Format.

### Text
Holistics supports 2 text format: **String** and **HTML**. **HTML** is a special format type can read HTML tags in your string field and render the content of that field. You can make use of it to include images in your table, or turn strings into hyper links.


![](https://cdn.holistics.io/docs/readme/38aeccc-html-format.gif)

### Number
Holistics supports 2 primary number format: **Normal number** and **Currency**:

#### Normal Number
By default, your **number data type** will be using this format (with comma as the thousands separator).
However, you can change it to no format, percent or specify the number of digits after the decimal point.  

![](https://cdn.holistics.io/docs/readme/a751fba-number_format_adjust.gif)

#### Currency

Holistics currently supports 27 currencies: 

* US Dollar ($) 
* Euro (€) 
* Yen (¥) 
* Pound (£)
* Franc (Fr)
* Renminbi (元)
* Lira (₺)
* Won (₩)
* RUS Ruble (₽)
* IND Rupee (₹)
* PAK Rupee (₨)
* MEX Peso ($)
* PHL Peso (₱)
* AUS Dollar (A$)
* CAN Dollar (C$)
* SGP Dollar (S$)
* NZ Dollar (NZ$)
* HK Dollar (HK$)
* Shekel (₪)
* Real (R$)
* Krona (kr)
* Forint (Ft)
* Thai Baht (฿)
* Rupiah (Rp)
* Ringgit (RM)
* VN Dong (VND)
* BGD Taka (Tk)

### Date and Date Time
`Date` represents just a Date (no time portion) while `Date Time` shows both a date and time value.
You can change them to week, month, quarter or year as your preference. 

### True/False
A Boolean value of either a True or False. We do not support other formats for this type of data at this moment.
