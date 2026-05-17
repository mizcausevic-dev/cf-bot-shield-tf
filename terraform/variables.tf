variable "cloudflare_api_token" {
  type        = string
  description = "Cloudflare API token with ruleset and logpush permissions."
  sensitive   = true
}

variable "zone_id" {
  type        = string
  description = "Cloudflare zone identifier."
}

variable "allow_asns" {
  type        = list(number)
  description = "Trusted ASNs that should bypass generic abuse rules."
  default     = []
}

variable "block_asns" {
  type        = list(number)
  description = "Low-trust ASNs used for synthetic traffic or scraping."
  default     = [12389, 16509, 8075]
}

variable "logpush_destination" {
  type        = string
  description = "Destination bucket or endpoint for Cloudflare Logpush events."
}
