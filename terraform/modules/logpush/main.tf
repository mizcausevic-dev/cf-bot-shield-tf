terraform {
  required_providers {
    cloudflare = {
      source = "cloudflare/cloudflare"
    }
  }
}

resource "cloudflare_logpush_job" "edge_requests" {
  zone_id                     = var.zone_id
  dataset                     = "http_requests"
  destination_conf            = var.logpush_destination
  enabled                     = true
  max_upload_interval_seconds = 30
}
