terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}
provider "aws" { region = var.aws_region }
variable "aws_region" { type = string default = "us-east-1" }
resource "aws_s3_bucket" "audit_logs" { bucket = "vitalnexus-onecare-audit-logs" }
