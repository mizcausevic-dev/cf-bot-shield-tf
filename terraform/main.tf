terraform {
  required_version = ">= 1.7.0"

  required_providers {
    cloudflare = {
      source  = "cloudflare/cloudflare"
      version = "~> 5.8"
    }
  }
}

provider "cloudflare" {
  api_token = var.cloudflare_api_token
}

module "bot_shield" {
  source      = "./modules/bot_shield"
  zone_id     = var.zone_id
  allow_asns  = var.allow_asns
  block_asns  = var.block_asns
  pricing_uri = "/pricing"
  forms_uri   = "/api/forms"
}

module "logpush" {
  source              = "./modules/logpush"
  zone_id             = var.zone_id
  logpush_destination = var.logpush_destination
}
