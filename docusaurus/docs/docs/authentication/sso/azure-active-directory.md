---
title: "SSO integration with Azure Active Directory"
---

These are instructions for setting up Holistics SAML SSO with Azure. If you use a different identity provider and need assistance with configuration, please [contact our support team](mailto:support@holistics.io).

## Step 1: add a new enterprise application
1. In **Azure Active Directory**, select the **Enterprise applications** option in the left sidebar. Click on  <span style= {{ verticalAlign: "middle" }} class="material-icons"> add </span> **New > Enterprise Application** to add a new enterprise application.

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/add-new-enterprise-application.png" width="5116" height="1920" />

2. Then, click on **Create your own application**. Enter **Holistics** in the "Name" field and click on the **Add** button to add the application.

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/create-holistics-application.png" width="4004" height="2424" />

## Step 2: add users and groups
Click on the newly-created **Holistics** application. Then, select **Users and Groups** in the left sidebar. Finally, add your users into this application. 

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/add-users-and-groups.png" width="5604" height="2148" />

## Step 3: configure single sign-on with SAML
In the **Holistics** application overview, click on **Single Sign-on** on the left sidebar. Select **SAML** as the sign-on method. 

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/saml-selection.png" width="5428" height="2524" />

### Section 1: basic SAML configuration section
1. Click <span style= {{ verticalAlign: "middle" }} class="material-icons">edit</span> **Edit** in the **Basic SAML Configuration** section (section 1). 

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/edit-basic-saml-configuration.png" width="4508" height="1820" />


Fill in **Identifier** and **Reply URL** fields. If you are unsure about these values, depending on your [data center](/docs/security-compliance/data-centers#how-do-i-know-which-data-center-im-on), go to your **SSO Configuration URL** and copy them. **Remember to toggle Authenticate with SSO (SAML) to on first.**

:::info 
Depending on your [data center](/docs/security-compliance/data-centers#how-do-i-know-which-data-center-im-on), your **SSO Configurations URL** would be:
- EU server: https://eu.holistics.io/manage/settings#sso.
- APAC server: https://secure.holistics.io/manage/settings#sso.
- US server:  https://us.holistics.io/manage/settings#sso.
:::

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/map-holistics-values-to-azure.png" width="8936" height="7348" />

2. Click **Save** to save the configuration. 


### Section 2: attributes & claims section
1. Click **Edit** on the **Attributes & Claims** section.  You will need to edit *every line* in the **Additional claims** section. Click on each line to begin the editing. Remove the namespace section in all the records. 

:::caution Change emailaddress attribute name to email
By default, there is an attribute name **emailaddress** in AzureAD. Change this into **email** to conform to Holistics configurations.
:::

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/attributes-and-claims.png" width="6020" height="4012" />

2. Click **Save**. After editing, the second section should look like this. 

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/section-2-after-edit.png" width="1522" height="361" />

### Section 3: SAML signing certificate
Download **Certificate (Base64)** from the section. Copy its content and paste it into the **Certificate** box of your **SSO Configurations** in **Holistics**.

:::info 
Depending on your [data center](/docs/security-compliance/data-centers#how-do-i-know-which-data-center-im-on), your **SSO Configuration URL** would be:
- EU server: https://eu.holistics.io/manage/settings#sso.
- APAC server: https://secure.holistics.io/manage/settings#sso.
- US server:  https://us.holistics.io/manage/settings#sso.
:::

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/certificate.png" width="6252" height="2960" />

### Section 4: set up Holistics
Copy the **Login URL** in the Azure section and paste it to **Identity Provider Single Sign On URL** in your **SSO Configurations** in **Holistics**.

:::info 
Depending on your [data center](/docs/security-compliance/data-centers#how-do-i-know-which-data-center-im-on), your **SSO Configurations URL** would be:
- EU server: https://eu.holistics.io/manage/settings#sso.
- APAC server: https://secure.holistics.io/manage/settings#sso.
- US server:  https://us.holistics.io/manage/settings#sso.
:::

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/login-url.png" width="4108" height="2056" />


### Section 5: test single sign-on with Holistics
Click on **Test** in this section to verify that the setup was done correctly. You should be able to login to Holistics.

<img alt="" title="" src="https://cdn.holistics.io/docs/azure-sso/test.png" width="1565" height="281" />
