export class MobileApp {
  private static instance: MobileApp
  private isInitialized = false

  private constructor() {}

  static getInstance(): MobileApp {
    if (!MobileApp.instance) {
      MobileApp.instance = new MobileApp()
    }
    return MobileApp.instance
  }

  async initialize(): Promise<void> {
    if (this.isInitialized) return
    this.isInitialized = true
  }

  async onAppResume(): Promise<void> {}

  async onAppPause(): Promise<void> {}

  async onAppDestroy(): Promise<void> {}
}

export const mobileApp = MobileApp.getInstance()
