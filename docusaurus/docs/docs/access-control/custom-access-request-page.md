---
title: "Custom Access Request Page"
sidebar_label: "Custom Access Request Page"
description: "Let users request access to restricted dashboards through customized forms and workflows"
---

:::warning Custom Plans
This feature is available in our custom plans. Please contact us to get access.
:::

## Introduction

Ever had users message you frantically because they can't access a dashboard? With custom 403 pages, you can turn that dead-end "Access Denied" screen into something actually useful.

Instead of users hitting a wall, you can:

- **Send them to a request form** - Link to Google Forms, Jotform, whatever you use  
- **Show who to contact** - "Need the sales dashboard? Email sales-ops@company.com"  
- **Give them next steps** - Link to your wiki, ticket system, or training docs  
- **Pre-fill their info** - Their name, email, and the dashboard they need are already filled in

This helps streamline the access request process and reduce the number of adhoc Slack messages.

<figure class='video-container'>
    <iframe width="560" height="315" src="https://www.youtube.com/embed/6p6NgzAdwJQ?si=Y0__M2OPb_fO5NPF" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</figure>


## Common Use Cases

### The "Request Access" Button
This is what most teams use. User can't see a dashboard? They click a button, fill out a form, done. You get notified and can approve it.

### "Contact the Right Team" 
Different dashboards, different owners. Finance owns the revenue dashboard? Show the finance team's contact. Sales owns pipeline metrics? Show sales-ops. No more playing telephone.

### "Here's How to Get Access"
Some companies have specific processes - maybe you need to complete data training first, or submit a ticket through ServiceNow. Link directly to those resources so users can help themselves.

## Quick Setup

1. Go to **Organization Settings** → **Custom 403 Page**
2. Grab one of the templates below (or write your own)
3. Replace the example links with your actual form URLs
4. Hit save

That's it. Next time someone hits a restricted dashboard, they'll see your custom message instead of a generic error.

## Ready-to-Use Templates

### Template 1: Simple "Request Access" Button

Just want to send users to a form? Here's the simplest version:

```html
<div style="font-family: -apple-system, system-ui, sans-serif; max-width: 600px; margin: 40px auto; padding: 20px;">
  <div style="background: white; border-radius: 8px; padding: 40px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <h1 style="color: #d32f2f; margin: 0 0 20px; font-size: 48px;">Access Required</h1>
    
    <p style="color: #666; font-size: 18px; line-height: 1.6; margin-bottom: 30px;">
      Hi {{ USER_NAME }}, you need permission to view this dashboard.
    </p>
    
    <div style="background: #f5f5f5; border-left: 4px solid #2196F3; padding: 15px; margin-bottom: 30px;">
      <strong>Dashboard:</strong> {{ CURRENT_PATH }}<br>
      <strong>Your email:</strong> {{ USER_EMAIL }}
    </div>
    
    <a href="https://forms.gle/YOUR_FORM_ID?entry.123456={{ USER_EMAIL }}&entry.789012={{ USER_NAME }}&entry.345678={{ CURRENT_URL }}" 
       target="_top"
       style="display: inline-block; background: #2196F3; color: white; padding: 12px 30px; text-decoration: none; border-radius: 4px; font-weight: 500;">
      Request Access
    </a>
    
    <p style="color: #999; font-size: 14px; margin-top: 30px;">
      Questions? Reach out to your admin or check our <a href="/help" target="_top">help docs</a>.
    </p>
  </div>
</div>
```

### Template 2: "Who Do I Contact?"

Got different teams owning different dashboards? Show users exactly who to reach out to:

```html
<div style="font-family: -apple-system, system-ui, sans-serif; max-width: 700px; margin: 40px auto; padding: 20px;">
  <div style="text-align: center; margin-bottom: 40px;">
    <h1 style="color: #333; font-size: 72px; margin: 0;">403</h1>
    <p style="color: #666; font-size: 20px;">This {{ TENANT_NAME }} dashboard requires special permissions</p>
  </div>
  
  <div style="background: white; border-radius: 8px; padding: 30px; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
    <h2 style="color: #333; margin-bottom: 20px;">Who to Contact</h2>
    
    <div style="border: 1px solid #e0e0e0; border-radius: 4px; padding: 20px; margin-bottom: 15px;">
      <h3 style="color: #2196F3; margin: 0 0 10px;">📊 Finance Dashboards</h3>
      <p style="margin: 5px 0;">Contact: finance-data@company.com</p>
      <p style="margin: 5px 0; color: #666;">For: Revenue, costs, budgeting dashboards</p>
    </div>
    
    <div style="border: 1px solid #e0e0e0; border-radius: 4px; padding: 20px; margin-bottom: 15px;">
      <h3 style="color: #4CAF50; margin: 0 0 10px;">💼 Sales Dashboards</h3>
      <p style="margin: 5px 0;">Contact: sales-ops@company.com</p>
      <p style="margin: 5px 0; color: #666;">For: Pipeline, quotas, territory dashboards</p>
    </div>
    
    <div style="border: 1px solid #e0e0e0; border-radius: 4px; padding: 20px;">
      <h3 style="color: #FF9800; margin: 0 0 10px;">👥 HR Dashboards</h3>
      <p style="margin: 5px 0;">Contact: people-analytics@company.com</p>
      <p style="margin: 5px 0; color: #666;">For: Headcount, compensation, engagement dashboards</p>
    </div>
    
    <div style="background: #f0f7ff; padding: 15px; margin-top: 20px; border-radius: 4px;">
      <strong>Include in your request:</strong> Dashboard URL ({{ CURRENT_URL }})
    </div>
  </div>
</div>
```

### Template 3: Connecting to Form Services

Want to pre-fill the user's info in your form? Here's how to set that up with different services:

#### Google Forms
```html
<!-- Create your form with these fields: Email, Name, Dashboard URL, Reason -->
<!-- Get the prefilled link from Forms > More > Get pre-filled link -->
<a href="https://forms.gle/YOUR_FORM_ID?entry.emailFieldId={{ USER_EMAIL }}&entry.nameFieldId={{ USER_NAME }}&entry.urlFieldId={{ CURRENT_URL }}" 
   target="_top" 
   style="background: #4285f4; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">
  Request via Google Forms
</a>
```

#### Jotform
```html
<!-- Jotform accepts URL parameters for field prefilling -->
<a href="https://form.jotform.com/YOUR_FORM_ID?email={{ USER_EMAIL }}&name={{ USER_NAME }}&dashboard={{ CURRENT_PATH }}" 
   target="_top"
   style="background: #FF6100; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">
  Request via Jotform
</a>
```

#### Microsoft Forms
```html
<!-- For Office 365 users -->
<a href="https://forms.office.com/r/YOUR_FORM_ID?email={{ USER_EMAIL }}&name={{ USER_NAME }}" 
   target="_top"
   style="background: #0078d4; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">
  Request via Microsoft Forms  
</a>
```

#### Typeform
```html
<!-- Typeform uses # for hidden fields -->
<a href="https://yourcompany.typeform.com/to/YOUR_FORM_ID#email={{ USER_EMAIL }}&name={{ USER_NAME }}&dashboard={{ CURRENT_URL }}" 
   target="_top"
   style="background: #262627; color: white; padding: 10px 20px; text-decoration: none; border-radius: 4px;">
  Request via Typeform
</a>
```

## Variables You Can Use

These automatically fill in with the user's actual info:

| Variable | Description | Example Output |
|----------|-------------|----------------|
| `{{ USER_NAME }}` | User's display name | "Jane Smith" |
| `{{ USER_EMAIL }}` | User's email | "jane@company.com" |
| `{{ TENANT_NAME }}` | Your organization | "Acme Corp" |
| `{{ CURRENT_PATH }}` | Dashboard path | "/dashboards/sales-metrics" |
| `{{ CURRENT_URL }}` | Full URL attempted | "https://app.holistics.io/dashboards/123" |
| `{{ CURRENT_HOST }}` | Domain name | "app.holistics.io" |

### Heads up: URL Encoding

Some form services get confused by special characters in URLs. If your form isn't pre-filling correctly, try URL encoding:

```html
<!-- Some form services need encoded URLs -->
<a href="https://forms.gle/abc123?dashboard={{ CURRENT_URL | urlencode }}" target="_top">
  Request Access
</a>
```

## What Works (and What Doesn't)

### You can use:
- HTML and CSS (inline or in `<style>` tags)
- Links to anywhere (just add `target="_top"`)
- All the variables listed above

### You can't use:
- JavaScript (security reasons)
- Form inputs or buttons (use links instead)
- External CSS files
- iframes

**Important:** All links must include `target="_top"` to navigate properly:

```html
<!-- Correct -->
<a href="https://forms.gle/abc123" target="_top">Request Access</a>

<!-- Won't work -->
<a href="https://forms.gle/abc123">Request Access</a>
```
