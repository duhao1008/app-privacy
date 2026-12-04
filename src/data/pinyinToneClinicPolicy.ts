import type { Policy } from './homePowerCostPolicy'

export const pinyinToneClinicPolicies: Record<'zh' | 'en', Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '拼音声调纠音练习2026 隐私政策',
    scope: '本政策适用于拼音声调纠音练习2026 iOS 应用（App Store 编号 6781913712）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: '英文' },
    sections: [
      {
        heading: '本机练习与记录',
        paragraphs: [
          '应用在您的设备上处理拼音练习和文字自测。本机保存各题的掌握状态和累计错次、当前自测目标、最近一次自测结果，以及您保存的自定义练习清单。练习、查看错题和使用自定义清单无需登录或连接反馈服务。',
          '查询或提交反馈时，应用不会自动发送练习记录、错题、掌握情况或自定义清单。您主动填入反馈表单的信息会随提交发送。',
        ],
      },
      {
        heading: '示范发音',
        paragraphs: [
          '1.1 的自测通过文字输入比对。2.0 中，您可以从错题进入原题复练，并点按按钮播放示范发音。应用把与该题音节和声调对应的一个预设汉字交给 iOS 系统语音合成，以普通话播放。系统语音是否可用取决于设备。应用不把您输入的答案或自定义清单交给此功能朗读。',
          '示范发音不要求麦克风权限。应用不录制或识别您的声音，也不向开发者发送您的声音或示范音频。语音合成由 iOS 提供，与应用的反馈服务分开。',
        ],
      },
      {
        heading: '查询反馈历史',
        paragraphs: [
          '打开设置中的「建议与反馈」时，应用会读取本机保存的随机安装标识（UUID）；如果尚无标识，应用会生成并保存在本机。打开列表时，即使未提交反馈，应用也会通过 HTTPS 发送 App Store 编号、安装标识、页码和每页条数，以查询与该标识关联的反馈、处理状态和回复。下拉刷新、加载更多及提交成功后刷新列表时也会查询。反馈功能无需登录。',
          '1.1 的反馈查询和提交发往 api-dh.hao-tools.com，2.0 的反馈查询和提交发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '点按「提交反馈」时，应用会发送您填写的标题、正文和选填的联系方式，同时发送 App Store 编号、应用包标识、应用名称和版本、操作系统版本、通用设备型号、系统语言和地区。部分应用或系统字段仅在可读取时发送。应用将同一个安装 UUID 用作提交中的用户标识和设备标识。',
          '反馈信息用于处理您提交的建议或问题，并在反馈列表中显示处理状态和回复。',
        ],
      },
      {
        heading: '联系',
        paragraphs: ['如对本政策或反馈信息的使用有疑问，可通过以下邮箱联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Pinyin Tone Clinic2026 Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Pinyin Tone Clinic2026 iOS app (App Store ID 6781913712).',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: 'Simplified Chinese', en: 'English' },
    sections: [
      {
        heading: 'On-device practice and records',
        paragraphs: [
          'The app processes pinyin practice and typed self-tests on your device. It saves your mastery status and cumulative mistake count for each item, the current self-test target, the most recent self-test result, and any custom practice lists you save. You can practice, review mistakes, and use custom lists without signing in or connecting to the feedback service.',
          'The app does not automatically send practice records, mistakes, mastery status, or custom lists when it retrieves or submits feedback. Information you enter in the feedback form is sent with your submission.',
        ],
      },
      {
        heading: 'Pronunciation examples',
        paragraphs: [
          'Version 1.1 checks typed answers in self-tests. In version 2.0, you can open the original exercise from your mistake list and tap a button to hear an example. The app passes one preset Chinese character matching the item’s syllable and tone to iOS speech synthesis for Mandarin playback. Voice availability depends on the device. This feature does not pass your typed answers or custom lists to iOS for playback.',
          'The pronunciation feature does not require microphone access. The app does not record or recognize your voice or send your voice or the example audio to the developer. iOS provides speech synthesis separately from the app’s feedback service.',
        ],
      },
      {
        heading: 'Retrieving feedback history',
        paragraphs: [
          'When you open Suggestions & Feedback in Settings, the app reads a random installation identifier (UUID) saved on your device. If none exists, it creates and saves one. Opening the list sends the App Store ID, installation identifier, page number, and page size over HTTPS, even if you have never submitted feedback. This retrieves feedback, status, and replies associated with that identifier. Pulling to refresh, loading more entries, and refreshing the list after a successful submission also make this request. Feedback does not require signing in.',
          'Version 1.1 sends feedback history requests and submissions to api-dh.hao-tools.com. Version 2.0 sends both to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit Feedback, the app sends the title and message you enter and any contact details you choose to provide. It also sends the App Store ID, bundle identifier, app name and version, operating system version, general device model, system language, and region. Some app or system fields are sent only when available. The app uses the same installation UUID for both the user and device identifiers in the submission.',
          'Feedback information is used to address your suggestions or issues and display their status and replies in the feedback list.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
