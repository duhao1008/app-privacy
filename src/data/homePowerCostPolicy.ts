export type Policy = {
  lang: string
  title: string
  scope: string
  navigationLabel: string
  languageNames: Record<string, string>
  websiteLabel?: string
  sections: { heading: string; paragraphs: string[] }[]
}

export const homePowerCostPolicies: Record<string, Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '家电电费计算器2026 隐私政策',
    scope: '本政策适用于家电电费计算器2026，自 2026 年 12 月 2 日起生效。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: '云小创官网',
    sections: [
      {
        heading: '电费计算与设置',
        paragraphs: [
          '应用在设备上计算电费。您输入的电价、用电数据、保存的方案和应用偏好保存在应用的本机存储中。',
        ],
      },
      {
        heading: '反馈所用的信息',
        paragraphs: [
          '发送反馈时，应用将标题、正文、您选填的联系方式，以及应用版本、系统版本、通用机型、语言和区域设置发送至云小创的反馈服务。区域来自系统设置。',
          '应用使用安装凭据来区分各安装提交的反馈，并允许对应安装查看回复和删除自己的反馈。查询旧版反馈时，应用使用此前保存在设备上的旧版安装标识及对应的应用标识。',
          '这些信息用于接收建议或问题、由公司工作人员处理并回复、在应用中展示回复，以及运行和保护反馈服务。需要由服务提供商协助处理时，我们要求其提供同等的数据保护。',
        ],
      },
      {
        heading: '保留和删除',
        paragraphs: [
          '服务端保留反馈及回复以便处理和回复，并按服务安全、故障排查和适用法律义务的需要保留相关记录。',
          '您可以在应用的反馈列表中左滑并确认删除新版反馈。删除会在服务器标记记录，使该记录和回复从应用中移除。后台记录、服务日志或备份可能在此后继续保留。',
          '您可以随时停止提交反馈。旧版记录、后台数据的删除申请及其他隐私问题，请通过下方公司联系方式提出。我们会核实请求涉及的记录并告知可处理的范围。',
        ],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Home Power Cost Calculator 2026 Privacy Policy',
    scope: 'This policy applies to Home Power Cost Calculator 2026 and takes effect December 2, 2026.',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: '简体中文', en: 'English' },
    websiteLabel: 'Company website',
    sections: [
      {
        heading: 'Calculations and settings',
        paragraphs: [
          'The app calculates electricity costs on your device. Electricity rates, usage inputs, saved plans, and app preferences are stored locally by the app.',
        ],
      },
      {
        heading: 'Information used for feedback',
        paragraphs: [
          'When you send feedback, the app sends the title, message, any contact information you choose to provide, and the app version, operating system version, general device model, language, and region setting to our support service. The region comes from your system settings.',
          'The app uses an installation credential to associate new feedback with the installation that sent it, so that installation can read replies and delete its own feedback. To display feedback from older versions, the app uses the legacy installation identifier saved on your device and the corresponding app identifier.',
          'We use this information to receive suggestions and issues, let our staff handle and reply to them, show replies in the app, and operate and protect the feedback service. When a service provider helps us process this information, we require equivalent data protection.',
        ],
      },
      {
        heading: 'Retention and deletion',
        paragraphs: [
          'We retain feedback and replies on our servers to handle and respond to them. Related records may also be retained as needed for service security, troubleshooting, and applicable legal obligations.',
          'For feedback sent using the current version, swipe left on a feedback item and confirm deletion. This marks the record as deleted on the server and removes the feedback and its reply from the app. Back-office records, service logs, or backups may remain afterward.',
          'You can stop sending feedback at any time. Use the company contact below to request deletion of legacy feedback or server records, or to raise a privacy question. We will verify which records the request covers and explain what we can process.',
        ],
      },
    ],
  },
}
