---
title: OpenID Connect
lead: >
    [OpenID Connect](https://openid.net){:class="usa-link--external"} (OIDC) is a simple identity layer built on top of the OAuth 2.0 protocol. Login.gov supports [version 1.0](https://openid.net/specs/openid-connect-core-1_0.html){:class="usa-link--external"} of the specification and conforms to the [iGov Profile](https://openid.net/wg/igov){:class="usa-link--external"}.
sidenav:
  - text: Getting started
    href: "oidc/getting-started/"
  - text: Authorization
    href: "oidc/authorization/"
  - text: Token
    href: "oidc/token/"
    links:
      - text: Request parameters
        href: "#request-parameters"
      - text: Token response
        href: "#token-response"
  - text: User info
    href: "oidc/user-info/"
  - text: Certificates
    href: "oidc/certificates/"
  - text: Logout
    href: "oidc/logout/"

---

<div class="grid-row grid-gap">
  <div class="desktop:grid-col-8 mobile:grid-col-full">
    <h2 id="token">Token</h2>
    <p>Clients use the token endpoint to exchange the authorization code for an  <code class="language-plaintext highlighter-rouge">access_token</code>. This token is needed to access the user info endpoint. To request a token, send a HTTP POST request to the /api/openid_connect/token endpoint.</p> 
    <p>View an example for <strong>private_key_jwt</strong>, <strong>PKCE</strong>, or <strong>private_key_jwt + PKCE</strong> in the side panel.</p>
    <h3 class="margin-top-4" id="request-parameters">Request Parameters</h3>
    <ul class="doc-sub-nav">
      <li id="jwt-nav" class="doc-sub-nav-item margin-left-neg-3"><a href="{% link _pages/oidc/token.md %}#token">JWT</a></li>
      <li id="pkce-nav" class="doc-sub-nav-item code-button__selected margin-left-3"><a href="{% link _pages/oidc/token/pkce.md %}#token">PKCE</a></li>
      <li id="jwt-pkce-nav" class="doc-sub-nav-item margin-left-3"><a href="{% link _pages/oidc/token/jwt-pkce.md %}#token">JWT + PKCE</a></li>
    </ul>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>code</h4>
        </div>
        <div class="grid-col-7 padding-bottom-2">
          <p>
            The authorization code returned by the <a class="usa-link" href="{{ '/oidc/authorization/#authorization-response' | prepend: site.baseurl }}">authorization response</a>.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row pkce-only">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>code_verifier</h4><span class="text-italic">required for PKCE</span>
        </div>
        <div class="grid-col-7">
          <p>
            The original value (before the SHA256) generated for the authorization request for PKCE that corresponds to the <code class="language-plaintext highlighter-rouge">code_challenge</code>.
          </p>
        </div>
      </div>
    </div>
    <p class="text-italic">To combine PKCE with private_key_jwt for extra security, also send the <code class="language-plaintext highlighter-rouge">client_assertion</code> and <code class="language-plaintext highlighter-rouge">client_assertion_type</code> parameters described on the <a class="usa-link" href="{% link _pages/oidc/token/jwt-pkce.md %}#token">JWT + PKCE</a> tab.</p>
    <div class="grid-row dev-doc-row">
      <div class="grid-col-5">
        <h4>grant_type</h4>
      </div>
      <div class="grid-col-7">
        <p>
          <code class="language-plaintext highlighter-rouge">authorization_code</code>
        </p>
      </div>
    </div>
  </div>
  <div class="usa-layout-docs__main code-snippet-column desktop:grid-col-4">
    <section id="pkce" class="code-snippet-section">
      <span class="code-button code-button__selected margin-left-2">PKCE Request</span>
      {% include snippets/oidc/token/pkce.md %}
    </section>
  </div>
</div>
<div class="grid-row grid-gap">
  <div class="desktop:grid-col-8 mobile:grid-col-full">
    <h3 id="token-response" class="margin-top-6">Token response</h3>
    <p>The token response will be a JSON object containing the following:</p>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4 id="access_token-string">access_token<span class="text-normal"> (string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            An unique token used to access the <a href="{{ '/oidc/user-info/' | prepend: site.baseurl }}" class="usa-link">user info endpoint</a>.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>token_type <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            The type of access token, which will always be <code class="language-plaintext highlighter-rouge">Bearer</code>.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>expires_in <span class="text-normal">(number)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            The number of seconds the access token will expire.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>id_token <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            A signed <a href="https://jwt.io/" class="usa-link usa-link--external">JWT</a> that contains basic attributes about the user and it is signed using the <code class="language-plaintext highlighter-rouge">RS256</code> algorithm. The public key used to verify this JWT is available from the <a href="{{ '/oidc/certificates/' | prepend: site.baseurl }}" class="usa-link">certificates</a> endpoint.
          </p>
        </div>
      </div>
    </div>
    <p>The <code class="language-plaintext highlighter-rouge">id_token</code> contains the following claims:</p>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>iss <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            The issuer of the response, which will be the URL of the Login.gov IdP, for example: <code class="language-plaintext highlighter-rouge">https://idp.int.identitysandbox.gov</code>.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>sub <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            The subject identifier, the UUID of the Login.gov user (see <a href="{{ '/attributes/' | prepend: site.baseurl }}" class="usa-link">user attributes</a>).
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>aud <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            The audience, which will be the <code class="language-plaintext highlighter-rouge">client_id</code>.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>acr <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">
          <p>
            The Authentication Context Class Reference value of the returned claims, from the original <a href="{{ '/oidc/authorization/' | prepend: site.baseurl }}" class="usa-link">authorization request</a>.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>at_hash <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            The access token hash, a URL-safe base-64 encoding of the left 128 bits of the SHA256 of the <code class="language-plaintext highlighter-rouge">access_token</code> value. Provided so the client can verify the <code class="language-plaintext highlighter-rouge">access_token</code> value.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>c_hash <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            The code hash, a URL-safe base-64 encoding of the left 128 bits of the SHA256 of the authorization <code class="language-plaintext highlighter-rouge">code</code> value. Provided so the client can verify the <code class="language-plaintext highlighter-rouge">code</code> value.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>exp <span class="text-normal">(number)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            The expiration time for this token, an integer timestamp representing the number of seconds since the Unix Epoch.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4 id="iat-number">iat <span class="text-normal">(number)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            Time at which the JWT was issued, an integer timestamp representing the number of seconds since the Unix Epoch.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>jti <span class="text-normal">(number)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            The JWT ID, a unique identifier for the token which can be used to prevent reuse of the token. Should be an unguessable, random string generated by the client.
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>nbf <span class="text-normal">(number)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            The “not before” value, an integer timestamp of when the token will start to be valid (number of seconds since the Unix Epoch).
          </p>
        </div>
      </div>
    </div>
    <div class="dev-doc-row">
      <div class="grid-row">
        <div class="grid-col-5">
          <h4>nonce <span class="text-normal">(string)</span></h4>
        </div>
        <div class="grid-col-7">       
          <p>
            The nonce value provided by the client in the <a class="usa-link" href="{{ '/oidc/authorization/' | prepend: site.baseurl }}">authorization request</a>. A unique value, at least 22 characters in length, used to verify the integrity of the <code class="language-plaintext highlighter-rouge">id_token</code> and mitigate <a href="https://en.wikipedia.org/wiki/Replay_attack" class="usa-link usa-link--external">replay attacks</a>. This value should include per-session state and be unguessable by attackers. Read more about <a href="https://openid.net/specs/openid-connect-core-1_0.html#NonceNotes" class="usa-link usa-link--external">nonce implementation</a> in the spec.
          </p>
        </div>
      </div>
    </div>
    <a href="{{ '/oidc/user-info/' | prepend: site.baseurl }}" class="usa-link margin-top-4 mobile:display-none desktop:display-block">Next step: User info</a>
  </div>
  <div class="usa-layout-docs__main code-snippet-column desktop:grid-col-4">
    <section class="code-snippet-section margin-top-2 position-relative z-index-1">
      <button id="oidc_token_tab1_button" data-selector="oidc_token" class="code-button code-button__selected margin-left-2">Response</button>
      <button id="oidc_token_tab2_button" data-selector="oidc_token" class="code-button margin-left-2">Decoded id_token</button>
      <section id="oidc_token_tab1">
        {% include snippets/oidc/token/response.md %}
      </section>
      <section id="oidc_token_tab2" hidden>
        {% include snippets/oidc/token/token.md %}
      </section>
    </section>
  </div>
  <a href="{{ '/oidc/user-info/' | prepend: site.baseurl }}" class="usa-link mobile:display-block desktop:display-none margin-top-2">Next step: User info</a>
</div>
