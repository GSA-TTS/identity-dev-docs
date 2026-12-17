---
title: Production deployment
lead: >
  Once you’ve set up your integration through [our portal](https://portal.int.identitysandbox.gov/) and tested, you can request deployment to the Login.gov production environment.

redirect_from:
  - /production-deployment/
sidenav:
  - text: Before deployment
    href: "#before-deployment"
  - text: Confirm Interagency Agreement (IAA)
    href: "#confirm-interagency-agreement-iaa"
  - text: Production configuration process
    href: "#production-configuration-process"
  - text: Production endpoints
    href: "#production-endpoints"
  - text: Request deployment
    href: "#request-deployment"
  - text: Staging environment
    href: "#staging-environment"
  - text: Changes to production configurations
    href: "#changes-to-production-configurations"
  - text: Certificate Rotation Process
    href: "#certificate-rotation-process"
---
{% capture deployment_warning %}
Please note: The deployment process can take up to two weeks to complete. You may wish to have a grace period between when we deploy and when you add the Login.gov button to your site.
{% endcapture %}

{% include alert.html content=deployment_warning alert_class="usa-alert--warning" %}

## We're here to assist

Our dedicated Onboarding Team is available to ensure your production launch goes smoothly. If you haven’t already, get in touch by submitting a ticket request to the [Partner Support Help Desk](https://partners.login.gov/hc/en-us/requests/new) to:
- Launch a new application under a new integration
- Launch a new application under an existing integration (i.e. under a “broker application”)
- Make a configuration change to your existing integration


## Before deployment

Make sure you have the following items ready before you start the deployment process:

-   [Signed Interagency Agreement (IAA) listing this integration]({{ site.baseurl}}/production/#confirm-interagency-agreement-iaa)

-   A dedicated [integration configuration within the portal](https://portal.int.identitysandbox.gov/)
    * We recommend having two configurations, one that is intended for deployment to production and one which is purely for testing purposes.
    * All production URLs should have .gov, .mil, or a dedicated .com address and point to an Authority to Operate (ATO) approved environment.

-   A user account in the [Login.gov production environment](https://secure.login.gov)

-   You must include an agency logo for your application. [Learn more about our logo guidelines.](/user-experience/agency-logo/)

- A public certificate that adheres to these best practices:
  - Expiration date of 1 to 3 years depending on use and risk factors (see [NIST 800-57 Part 1 Rev. 5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf)).
  - Positive serial number at least 16 characters in length
  - Minimum length of 2048 bits

Depending on your agency’s integration, additional items may be needed:

- **If this is a SAML integration (not OpenID Connect), please ensure that:**

  -   Assertion Consumer Logout Service URL is defined.

  -   SAML Assertion Encryption is enabled.

        -   If you are using a service which does not support SAML encryption, please submit a technical support ticket through the [Partner Support Help Desk](https://partners.login.gov/hc/en-us/requests/new) for further guidance.

- **If this is an integration requesting identity proofed attributes, you must include a [Failure to Proof URL](/user-experience/failure-proof/).** Users will be redirected to this URL if they fail to complete the identity verification process. This page should communicate your agency's alternate methods of accessing your application.

If you have questions after reviewing this page, submit a technical support ticket through the [Partner Support Help Desk]({{ site.baseurl}}/support/#contacting-partner-support). You will need a [Login.gov production account](https://secure.login.gov) to submit technical support tickets. Your Login.gov production account and Login.gov sandbox (test environment) accounts are separate.


## Confirm Interagency Agreement (IAA)

You must have a signed IAA with Login.gov with your integration explicitly listed in it in order to deploy to production. You will need to provide the IAA number this application will be billed under. The IAA number format will include GTC-Order-Mod (e.g. LGABCFY210001-0001-0000), where GTC stands for General Terms & Conditions. You may also hear these referred to as forms 7600A and 7600B.

- If this is an integration requesting identity proofed attributes, you must include a [Failure to Proof URL](/user-experience/failure-proof/). Users will be redirected to this URL if they choose to cancel the identity verification process. This page should communicate your agency's alternate methods of accessing your application.

Please reach out to your agency IAA contact if you have any questions. If your agency does not already have an IAA, then ask your agency contact to [submit a partner interest form](https://partners.login.gov/hc/en-us/requests/new?ticket_form_id=5599398793108) to begin the IAA process, which can take up to 6 weeks to complete. [Learn more about the IAA process.](https://partners.login.gov/hc/en-us/p/get-started)

## Production configuration process

Before you can request deployment, you need to create a new and separate integration configuration on our Partner Portal. This new configuration will include your production certificate, URLs, and logo. When starting this process you need the following items ready to go:

- Signed IAA listing this integration
- ATO approved environment
- [Approved agency logo](/user-experience/agency-logo/) for your application

When you have the components required, follow these steps to create your production integration configuration:

1. [Create a new configuration on the](https://portal.int.identitysandbox.gov/) Login.gov Partner Portal. Select “Configurations” from the top menu, then select the “Create a new configuration” button.

1. Choose an agency team for the configuration from the drop down menu.

1. Select "Ready for Production" in the Dashboard Configuration section.

1. Enter the name of the application as it appears in your IAA in the "Configuration name" field. Do NOT use environment names such as "Prod" or "Production".

1. Enter the name of the application as it should appear to users in the "Friendly name" field. This is the name a user will see when logging in.

1. Select the Next button to move to the next steps.

1. Select the authentication protocol that will be used by the service provider:

    - OpenID Connect Private Key JWT
    - OpenID Connect PKCE
    - SAML

    If you want to combine private_key_jwt with PKCE for extra security, select "OpenID Connect Private Key JWT" here — this is not a separate protocol selection. Your application opts in to the combined flow at runtime by also sending the PKCE parameters described in the [OIDC Token documentation]({{ site.baseurl }}/oidc/token/#token).

1. Select the Identity Assurance Level (IAL), default Authentication Assurance Level (AAL), and the default attribute bundle if using SAML. For OIDC, the attributes can only be requested via the `scope` parameter in the authentication request. Select the Next button to move on to the issuer.

1. Enter the issuer, a unique string to identify the application in the Identity Provider (IdP). Select the Next button to move on to the next step.

1. Upload your logo file and public certificate file. The public certificate must adhere to the guidelines in [NIST 800-57 Part 1 Rev. 5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf), namely an expiration date of 1 to 3 years depending on use and risk factors. Note: the public certificate file may not be required if you are using the OIDC PKCE flow.

1. If you selected the OIDC protocol, enter the push notification URL and redirect URIs, if applicable. Please note that your redirect URIs must be secure (HTTPS) in order to be deployed to production. You can enter additional redirect URIs by selecting the “Add another URI” button.
  - If you selected the SAML protocol, you will be prompted to enter the Assertion Consumer Service URL, Assertion Consumer Logout Service URL, SP Initiated Login URL, SAML Assertion Encryption, Signed Response Message Requested, Return to App URL, Push notification URL, and Redirect URIs.
  - Select the Next button to move on to the final step.

1. Select the sign-in, sign-up, and forgot password help text users will encounter when accessing your application. This step is optional but encouraged to ensure better usability. Take a look at the [user experience guidance]({% link _pages/user-experience/help-text.md %}) for a good example of help text.

1. Once all fields are complete select the "Create configuration" button.

If you encounter errors or have questions after completing these steps, please submit a technical support ticket through the [Partner Support Help Desk](https://partners.login.gov/hc/en-us/requests/new).

## Production endpoints

You will need to configure your application to point to the following endpoint:

- **OpenID Connect**: `https://secure.login.gov/openid_connect/authorize`

- **SAML**: `https://secure.login.gov/api/saml/auth{{ site.data.saml.year.current }}`

Our integration documentation includes endpoint urls for our sandbox environment `https://idp.int.identitysandbox.gov/`. Our production environment is located at `https://secure.login.gov/`. The URL path to each endpoint remains the same. Only the domain will change.

Please be aware that the IdP certificate (X509 Certificate) in the production environment is different from the IdP certificate in the sandbox environment. The production IdP certificates can be found here:

-   **OpenID Connect**: `https://secure.login.gov/api/openid_connect/certs`

-   **SAML**: `https://secure.login.gov/api/saml/metadata{{ site.data.saml.year.current }}`

## Request deployment

Once you have:

1. [Confirmed that this integration is listed in a signed IAA](https://partners.login.gov/hc/en-us/p/get-started). **Do not request deployment if you are not certain that your application is listed in a signed IAA.**

2. [Created a production configuration]({{site.baseurl}}/production/#production-configuration-process).

3. Confirmed that you have a logo uploaded to your production configuration in the [Partner Portal](https://portal.int.identitysandbox.gov/). **An uploaded logo is required for the deployment process.**

You are ready to submit a [launch request](https://partners.login.gov/hc/en-us/requests/new?ticket_form_id=5663417357332) through the Partner Support Help Desk.

All changes to integrations between Login.gov and your application must be reviewed and deployed.

**We ask for at least two weeks notice for new integrations and changes to existing integrations. Push Notification URLs may require three weeks notice in order to allow the domain for outbound communication.**

We recommend a grace period between deployment and implementation on your site. Regular deployments occur every Tuesday and Thursday by the close of the business day. If the regular deployment is scheduled for a holiday, then it will be completed on an alternate day.

## Staging environment

We recommend using the sandbox environment to test your new configuration before requesting deployment. Many partners choose to create a separate staging application in our sandbox environment for testing because changes in the sandbox environment take effect immediately without waiting for review and deployment. You can determine and implement changes quickly and without submitting a support ticket.

### Sandbox deployment could not be initiated

If you see this error during deployment, your configuration has been saved successfully, but there was an error deploying your configuration to our sandbox environment. At this time, testing is not possible.

You can wait 15-30 minutes for our system to retry automatically, or contact the [Partner Support Help Desk](https://partners.login.gov/hc/en-us/requests/new) if the issue continues. Many deployment notifications resolve on their own without additional action.

## Changes to production configurations

**Changes to production configurations are not automatic and may take up to two weeks.**

If you need to make any changes to your deployed integration, here are the recommended steps:
1. Make those changes in your **sandbox** configuration in the [Partner Portal](https://portal.int.identitysandbox.gov/), and test the changes.
2. Once you've verified the changes are working as expected in the sandbox, make those changes in your production configuration in the Partner Portal.
3. At the top of your production configuration in the Partner Portal, click on the "Submit a request" button.
4. Select "Update my existing production integration" from the "How can we help you today?" dropdown. Here is a [direct link to the form](https://partners.login.gov/hc/en-us/requests/new?ticket_form_id=5664085973908).
5. Fill out the rest of the fields with details about the changes you made and submit the ticket.
6. Wait for us to confirm that your changes have been deployed to our production environment. This can take up to two weeks.

### Certificate Rotation Process

If you are rotating your application’s public/private keypair, or want to add an additional public certificate, please follow the instructions below to add the new certificate to your application’s Login.gov configuration.

**Please note that from the time you notify Login.gov of your intent to rotate certificates, it can take up to 2 weeks for the new certificate to be available in production.**

  Follow this process to initiate certificate rotation:

  **For OIDC integrations or SAML integrations sending signed requests:**

  1. Generate your new public/private keypair. Make sure the expiration is not more than 3 years as required by [NIST 800-57 Part 1 Rev. 5](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf).

  2. Upload your new public certificate in the Login.gov Portal production configuration for your application.

  3. Do **not** make **any other** changes on your end in your systems. Do **not** start using the new private key on your end.

  4. Submit a [ticket](https://partners.login.gov/hc/en-us/requests/new?ticket_form_id=5664085973908) to ask us to deploy your new public certificate to production. As a reminder, it can take up to 2 weeks for us to process any production configuration changes.

  5. Wait for us to confirm that your new certificate has been deployed to production.

  6. Once we confirm your new certificate is available in production, test the existing Production application to make sure everything still works with the old certificate and private key. In other words, don't make any changes yet. At this point, we're just confirming that having multiple certificates in production on the Login.gov side is perfectly fine. The reason this is safe when requests are properly signed is because we use the signature of the  request to determine which public certificate to use.

  7. Once you are confident everything is still working with the old setup, then you can start using the new private key on your end (the one that corresponds to the new cert you uploaded in step 2)

  8. Test the application again with the new cert and private key to make sure everything still works.

  9.  Once the new key pair is in use, please submit a request to remove the old certificate.


  **For SAML integrations not sending signed requests:**

  1.  Watch this video to learn [How and Why to Sign your SAML Requests](https://www.youtube.com/watch?v=i3BzLQ_PULU)

  2. If you're still not able to sign your requests, first make sure to test your new public/private keypair in your sandbox configuration by making sure it only contains your new public certificate, and removing all other certificates.

  3. Follow the same steps in the section above, but in step 4, provide the reason why you are not able to sign your SAML requests, and a date and time during business hours where we can coordinate the deployment of your certificate to minimize downtime.

  3. Once we deploy your certificate, steps 6-8 above will not apply.


{% capture expiration_date %}
Note: Login.gov takes no action based on the expiration date of the certificate, and integrations with expired certificates continue to function.
{% endcapture %}

{% include alert.html content=expiration_date alert_class="usa-alert--warning" %}
