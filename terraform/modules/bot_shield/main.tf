terraform {
  required_providers {
    cloudflare = {
      source = "cloudflare/cloudflare"
    }
  }
}

resource "cloudflare_ruleset" "custom_waf" {
  zone_id = var.zone_id
  name    = "bot-shield-custom-rules"
  kind    = "zone"
  phase   = "http_request_firewall_custom"

  rules = [
    {
      action      = "managed_challenge"
      expression  = "(cf.client.bot and not cf.bot_management.verified_bot)"
      description = "Challenge suspicious bot traffic"
      enabled     = true
    },
    {
      action      = "block"
      expression  = "(ip.geoip.asnum in {${join(" ", var.block_asns)}} and not cf.bot_management.verified_bot)"
      description = "Block low-trust automation networks"
      enabled     = true
    },
    {
      action      = "js_challenge"
      expression  = "(http.request.method eq \"POST\" and starts_with(http.request.uri.path, var.forms_uri))"
      description = "Challenge form abuse bursts"
      enabled     = true
    }
  ]
}

resource "cloudflare_ruleset" "rate_limits" {
  zone_id = var.zone_id
  name    = "bot-shield-rate-limits"
  kind    = "zone"
  phase   = "http_ratelimit"

  rules = [
    {
      action      = "block"
      expression  = "(http.request.uri.path contains var.pricing_uri)"
      description = "Throttle repeated pricing reconnaissance"
      enabled     = true
      ratelimit = {
        characteristics     = ["cf.colo.id", "ip.src"]
        period              = 60
        requests_per_period = 45
        mitigation_timeout  = 600
      }
    }
  ]
}
