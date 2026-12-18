# Workflows

![Workflows for Umbraco Forms Logo](https://raw.githubusercontent.com/YourITGroup/umbraco-community-forms-workflows/main/GithubFiles/Logo/Subscribe_logo.png)

Umbraco Forms Workflows by the community for Umbraco.

Available workflows include:

* Mailcoach Email Subscription sign-up
* MailChimp Email Subscription sign-up
* Campaign Manager Email Subscription sign-up
* MailerLite Email Subscription sign-up

## Compatibility

This version targets **Umbraco 19** and **Umbraco Forms 19** (.NET 11). For Umbraco 18, use the `18.x` releases; for Umbraco 17, the `17.x` releases.

## Configuration

Add Workflow Settings to `appsettings.json` with the following configuration.  The Mailing List settings are optional and can be configured directly on the Workflow:

```json
{
  "Community": {
    "Forms": {
      "Mailcoach": {
        "ApiDomain": "your-mailcoach-domain.com",
        "ApiToken": "your-mailcoach-api-token"
      },
      "MailChimp": {
        "ApiKey": "mailchimp-api-key"
      },
      "MailerLite": {
        "ApiToken": "your-mailerlite-api-token"
      }
    }
  }
}
```

### Mailcoach Workflow

The Mailcoach workflow configuration accepts a domain name for a mailcoach server - for example, `{your-account}.mailcoach.app` or a private mailcoach server - as well as a Mailcoach token.  
If not set, these will fall back to the settings in `appsettings`.

### MailChimp Workflow

The Mailcoach workflow configuration accepts an API Key.  If not set, it will fall back to the settings in `appsettings`.


### Campaign Monitor Workflow

The Campaign Monitor workflow configuration accepts an API Key and Client (if more than one found).  If not set, it will fall back to the settings in `appsettings`.

It also supports opting in for SMS Sending and Tracking.

### MailerLite Workflow

The MailerLite workflow configuration accepts an API Token.  If not set, it will fall back to the settings in `appsettings`.

Subscribers can be added to one or more MailerLite groups, selected via a multi-select picker, and form fields can be mapped to MailerLite subscriber fields.  A "Double Opt In" option marks new subscribers as `unconfirmed` until they confirm their subscription; when disabled, subscribers are added as `active`.

## Logo

The package logo uses the "mailing list" (by Thomas Deckert) icon from the Noun Project, licensed under CC BY 3.0 US.
 