# Runbook — optiekolemans.com: one.com → Strato, hosted on GitHub Pages

| Item          | Value                                          |
|---------------|------------------------------------------------|
| Domain        | `optiekolemans.com`                            |
| Canonical     | `www.optiekolemans.com` (apex redirects to it) |
| Repo          | `MCtje/optiek-olemans`                         |
| Pages host    | `mctje.github.io`                              |
| Old registrar | one.com                                        |
| New registrar | strato.nl                                      |

## 0. Before you start

- [ ] **Mail.** one.com hosts mail for `@optiekolemans.com` (MX → `mx1..4.pub.mailpod10-cph3.one.com`). After the transfer Strato's nameservers take over and those MX records are gone. List the mailboxes in use, then either order a Strato mail package and migrate them, or recreate the one.com MX records at Strato and keep the one.com mail subscription.
- [ ] **Registrant email.** one.com sends the auth code to the domain *owner* address (Control Panel → domain → owner details). Make sure it is reachable and not an `@optiekolemans.com` mailbox you are about to lose.
- [ ] **60-day rule.** A `.com` cannot be transferred within 60 days of registration or a previous transfer.
- [ ] **Snapshot current DNS:**

  ```sh
  for t in NS A AAAA MX TXT; do dig +short optiekolemans.com $t; done
  dig +short www.optiekolemans.com
  ```

## 1. Transfer the domain

1. one.com Control Panel → domain → unlock it, request the **Auth-ID / EPP code** ([help](https://help.one.com/hc/en-us/articles/14537316791825-Where-do-I-find-my-Auth-ID-EPP-code)).
2. strato.nl → **Domeinen → Domein verhuizen** → `optiekolemans.com` → enter the auth code → order.
3. Approve the transfer mail(s) sent to the registrant address.
4. Wait — up to 10 days, usually 1–5 ([one.com](https://help.one.com/hc/en-us/articles/9459232638353)).
5. Done when `dig +short NS optiekolemans.com` returns Strato nameservers and the domain shows in Strato's **Domeinbeheer**.

The one.com subscription is **not** cancelled by the transfer. Cancel it in step 5, after mail is confirmed working.

## 2. DNS at Strato

Strato login → **Domeinen → Domeinbeheer** → gear icon next to `optiekolemans.com` → **DNS** ([Strato FAQ](https://www.strato.de/faq/domains/wie-kann-ich-bei-strato-meine-dns-eintraege-verwalten/)).

| Host                | Type  | Value                                                                                   |
|---------------------|-------|-----------------------------------------------------------------------------------------|
| `optiekolemans.com` | A     | `185.199.108.153` `185.199.109.153` `185.199.110.153` `185.199.111.153`                 |
| `optiekolemans.com` | AAAA  | `2606:50c0:8000::153` `2606:50c0:8001::153` `2606:50c0:8002::153` `2606:50c0:8003::153` |
| `www`               | CNAME | `mctje.github.io`                                                                       |
| `optiekolemans.com` | MX    | Strato mail (set by the mail package) or the one.com MX from step 0                     |

1. **A-record → beheren** → "ander IP-adres" → enter the GitHub IPs. If the panel accepts only one address, use `185.199.108.153`.
2. **AAAA-record** likewise, or leave it off — IPv4 alone works.
3. `www`: **Instellingen → Subdomein aanmaken** → `www` (skip if it exists) → its gear icon → **DNS → CNAME** → `mctje.github.io` ([Strato FAQ](https://www.strato.de/faq/domains/so-aendern-sie-den-cname-eintrag-fuer-ihre-subdomain/)).
4. No wildcard (`*`) records.
5. Propagation: up to 24 h.

Check:

```sh
dig +short optiekolemans.com A
dig +short www.optiekolemans.com CNAME
```

## 3. GitHub custom domain

### 3a. Verify the domain (prevents takeover)

1. GitHub → profile **Settings → Pages → Add a domain** → `optiekolemans.com`.
2. Add the shown TXT record at Strato (**DNS → TXT-records**): host `_github-pages-challenge-MCtje`, value from GitHub.
3. Back on GitHub → **Verify**.

### 3b. Serve from the root path

The workflow builds for `/optiek-olemans/`; a custom domain serves from `/`. In `.github/workflows/pages.yml`:

```yaml
env:
  PAGES_BASE_PATH: ""
```

Commit and push; the deploy runs on push to `main`. The `mctje.github.io/optiek-olemans/` URL breaks from here on, until step 3c redirects it.

### 3c. Attach the domain

1. Repo → **Settings → Pages → Custom domain** → `www.optiekolemans.com` → **Save**. No `CNAME` file is needed with an Actions deploy ([GitHub docs](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)).
2. Wait for the DNS check to go green.
3. Tick **Enforce HTTPS** once it is clickable (certificate can take up to 1 h).

## 4. Verify

```sh
curl -sI http://optiekolemans.com      | grep -i location   # → https://www.optiekolemans.com/
curl -sI https://www.optiekolemans.com | head -1            # → HTTP/2 200
```

- [ ] Site loads with images and favicon on `https://www.optiekolemans.com`.
- [ ] Mail sent to an `@optiekolemans.com` address arrives.

## 5. Clean up

- [ ] Cancel the one.com subscription (hosting, and mail if migrated).
