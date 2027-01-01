---
title: User attributes
lead: >
  Login.gov user accounts are either identity proofed or self-asserted.
---

Here are the possible attributes that can be requested at a given IAL. This table contains the available user attributes, the IAL they are associated with, and how they can be accessed in OpenID Connect (OIDC) and SAML.

It is important to expect any number of characters in the `(string)` datatype unless directly followed by a number such as `(string36)`. Strings are encrypted and stored in a text datatype with a maximum length of 65,535 bytes.

<!-- the checkmark is semantic, so needs slightly different tags than the generic icon -->
{% capture checkmark %}
<div class="text-primary">
  <svg role="img" class="usa-icon usa-icon--size-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"  aria-label="Checkmark">
     <use xlink:href="{{site.baseurl}}/assets/img/sprite.svg#check"></use>
  </svg>
</div>
{% endcapture %}

<table>
  <thead>
    <th>Attribute</th>
    <th>Auth Only</th>
    <th>ID Proofed</th>
    <th>OpenID Connect</th>
    <th>SAML</th>
  </thead>
  <tbody>
    <tr>
<td markdown="1">
**UUID**<br /> The user's [universally unique identifier](https://en.wikipedia.org/wiki/Universally_unique_identifier).
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`sub` (string36)
</td>
<td markdown="1">
`uuid` (string36)
</td>
    </tr>
    <tr>
<td markdown="1">
**Email<sup>**</sup>**<br />The user's email address.
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`email` (string)

Requires the `email` scope.
</td>
<td markdown="1">
`email` (string)
</td>
    </tr>
    <tr>
<td markdown="1">
**All emails<sup>**</sup>**<br />All of the email addresses on the user's account.
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`all_emails` (array of strings)
</td>
<td markdown="1">
`all_emails` (array of strings)
</td>
    </tr>
    <tr>
<td markdown="1">
**Locale**<br />The user's language preference.
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`locale` (string, ISO 639-1 language code)
</td>
<td markdown="1">
`locale` (string, ISO 639-1 language code)
</td>
    </tr>
    <tr>
<td markdown="1">
**IAL**<br />Identity Assurance Level [NIST 800-63-4](https://pages.nist.gov/800-63-4/).
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`ial` (url, urn)

See [OpenID Connect IAL values](/oidc/authorization/#service_level)
</td>
<td markdown="1">
`ial` (url, urn)

See [SAML IAL values](/saml/authentication/#service_level)
</td>
    </tr>
    <tr>
<td markdown="1">
**AAL**<br />Authenticator Assurance Level [NIST 800-63-4](https://pages.nist.gov/800-63-4/).
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`aal` (url, urn)

See [OpenID Connect AAL values](/oidc/authorization/#aal_values)
</td>
<td markdown="1">
`aal` (url, urn)

See [SAML AAL values](/saml/authentication/#aal_values)
</td>
    </tr>
    <tr>
<td markdown="1">
**First name**<br />The user's first (given) name.
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`given_name` (string)

Requires `profile` or `profile:name` scopes.
</td>
<td markdown="1">
`first_name` (string)
</td>
    </tr>
    <tr>
<td markdown="1">
**Last name**<br />The user's last (family) name.
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`family_name` (string)

Requires `profile` or `profile:name` scopes.
</td>
<td markdown="1">
`last_name` (string)
</td>
    </tr>
    <tr>
<td markdown="1">
**Address**<br />The user's address, including street, city, state, and zip code.
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1" class="text-no-wrap">
`address` (object)

The [address claim](https://openid.net/specs/openid-connect-core-1_0.html#AddressClaim), containing: <br />
`street_address` (string) <br />
`locality` (city, string) <br />
`region` (state, string) <br />
`postal_code` (zip code, string5)
<br /><br />
Requires the `address` scope.
</td>
<td markdown="1">
`address1` (string) <br />
`address2` (string) <br />
`city` (string) <br />
`state` (string) <br />
`zipcode` (string5)
</td>
    </tr>
    <tr>
<td markdown="1">
  **Phone<sup>*</sup>**<br />The user's phone number formatted as [E.164](https://en.wikipedia.org/wiki/E.164), for example: `+18881112222`.
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`phone` (string, null)

Requires the `phone` scope.
</td>
<td markdown="1">
`phone` (string, null)
</td>
    </tr>
    <tr>
<td markdown="1">
  **Phone Verified<sup>*</sup>**<br />Whether records indicate that the phone number is associated with the user.
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`phone_verified` (boolean, null)

Requires the `phone` scope.
</td>
<td markdown="1">
`phone_verified` (boolean, null)
</td>
    </tr>
    <tr>
<td markdown="1">
**Date of birth**<br />Formatted as [ISO 8601:2004](https://en.wikipedia.org/wiki/ISO_8601), for example: `YYYY-MM-DD`.
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`birthdate` (string10)

Requires `profile` or `profile:birthdate` scopes.
</td>
<td markdown="1">
`dob` (string10)
</td>
    </tr>
    <tr>
<td markdown="1">
**Social security number**<br />
Nine digits without dashes, for example: `111111111`
</td>
<td></td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`social_security_number` (string9)

Requires the `social_security_number` scope.
</td>
<td markdown="1">
`ssn` (string9)
</td>
    </tr>
    <tr>
<td markdown="1">
  **Verification timestamp<sup>*</sup>** <br />
When the user's identity was last verified (or empty if it has never been verified).
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`verified_at` (number, null)

Seconds since the Unix Epoch

Requires `profile` or `profile:verified_at` scopes.
</td>
<td markdown="1">
`verified_at` (string, ISO8601 format)
</td>
    </tr>
    <tr>
<td markdown="1">
**x509** <br />
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`x509_issuer` (string)
`x509_presented` (string)
`x509_subject` (string)

Requires the `x509` scope.
</td>
<td markdown="1">
n/a
</td>
    </tr>
    <tr>
<td markdown="1">
**x509 Issuer** <br />
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`x509_issuer` (string)

Requires the `x509:issuer` or `x509` scope.
</td>
<td markdown="1">
`x509_issuer` (string)
</td>
    </tr>
    <tr>
<td markdown="1">
**x509 Subject** <br />
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`x509_subject` (string)

Requires the `x509:subject` or `x509` scope.
</td>
<td markdown="1">
`x509_subject` (string)
</td>
    </tr>
    <tr>
<td markdown="1">
**x509 Presented** <br />
</td>
<td>
{{ checkmark }}
</td>
<td>
{{ checkmark }}
</td>
<td markdown="1">
`x509_presented` (boolean)

Requires the `x509:presented` or `x509` scope.
</td>
<td markdown="1">
`x509_presented` (string)
</td>
    </tr>
  </tbody>
</table>
<sup>*</sup>Please note that only `phone` and `verified_at` IdV user attributes may be returned as null. `verified_at` is only available for integrations that are permitted to use our identity verification service. If the "Level of Service" in your Partner Portal configuration is "Authentication only," `verified_at` will always be `null`, even if the user is verified.

<sup>**</sup>To learn the difference between `email` and `all_emails`, read [How to ensure users sign in with the correct email address](https://partners.login.gov/hc/en-us/articles/55151102583060-How-to-ensure-users-sign-in-with-the-correct-email-address-when-they-have-multiple-email-addresses-associated-with-their-Login-gov-account).

[checkmark]: {{ site.baseurl }}/assets/img/check.svg
