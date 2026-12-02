import type { Policy } from './homePowerCostPolicy'

export const tradeQuoteCalcPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '外贸报价助手 隐私政策',
    scope: '本政策说明外贸报价助手处理报价和反馈信息的方式。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '报价计算和导出',
        paragraphs: [
          '应用在设备上计算报价，保存的报价和设置存放在应用的本机存储中。通过系统分享功能导出时，您可以选择接收报价文件的应用或联系人。',
        ],
      },
      {
        heading: '反馈及回复',
        paragraphs: [
          '发送反馈时，应用会向云小创的反馈服务发送标题、正文、您选填的联系方式、本应用分配的安装标识，以及应用标识、名称和版本、系统版本、通用机型、语言和区域设置。区域取自系统设置。',
          '在应用内查询反馈或回复时，服务通过应用标识和安装标识查找相应记录。公司工作人员使用这些资料处理建议和问题并回复。有关资料也用于运行、保护和排查反馈服务。需要服务提供商协助处理时，我们要求其提供同等的数据保护。',
        ],
      },
      {
        heading: '保留、删除及联系',
        paragraphs: [
          '服务端会保留反馈和回复供后续查询和处理。与支持、安全、排障或适用法律义务有关的记录，按这些用途所需保留。',
          '您可以随时停止提交反馈。需要删除反馈、了解相关资料的保留情况或提出隐私问题时，请联系下方的云小创公开受理邮箱。我们会核实请求涉及的记录并告知可处理的范围。',
        ],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Trade Quote Calculator Privacy Policy',
    scope: 'This policy explains how Trade Quote Calculator handles quotes and feedback.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'Quote calculations and exports',
        paragraphs: [
          'The app calculates quotes on your device. Saved quotes and preferences are stored locally by the app. When you use the system sharing feature, you choose the app or contact that receives the exported quote.',
        ],
      },
      {
        heading: 'Feedback and replies',
        paragraphs: [
          'When you send feedback, our support service receives the title, message, any contact details you provide, the installation identifier assigned by the app, and the app identifier, name and version, operating system version, general device model, language, and region setting. The region comes from your system settings.',
          'When you open feedback history or replies, the service uses the app and installation identifiers to find the relevant records. Our staff use this information to handle and reply to requests. We also use relevant information to operate, protect, and troubleshoot the feedback service. When a service provider helps us process this information, we require equivalent data protection.',
        ],
      },
      {
        heading: 'Retention, deletion, and contact',
        paragraphs: [
          'We retain feedback and replies on our servers so they can be handled and viewed later. Related records are retained as needed for support, security, troubleshooting, or applicable legal obligations.',
          'You can stop submitting feedback at any time. Use the company contact below to request deletion of feedback, ask about retention, or raise a privacy question. We will verify which records the request covers and explain what we can process.',
        ],
      },
    ],
  },
}
