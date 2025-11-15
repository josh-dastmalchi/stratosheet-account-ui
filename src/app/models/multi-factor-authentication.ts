export class MultiFactorAuthenticationSetupInformation {
  constructor(
    public secret: string,
    public recoveryCode: string,
    public base64QrCode: string,
  ) {}
}
