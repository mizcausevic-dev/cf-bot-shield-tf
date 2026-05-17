variable "zone_id" {
  type = string
}

variable "allow_asns" {
  type    = list(number)
  default = []
}

variable "block_asns" {
  type = list(number)
}

variable "pricing_uri" {
  type = string
}

variable "forms_uri" {
  type = string
}
