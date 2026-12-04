import type { Policy } from './homePowerCostPolicy'

export const siteDailyLogPolicies: Record<'zh' | 'en', Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '工地施工日志与日报2026 隐私政策',
    scope: '本政策适用于工地施工日志与日报2026 iOS 应用（App Store 编号 6780661573）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: '本机日报、整改问题和模板',
        paragraphs: [
          '您填写的日报（如项目、日期、天气、施工进度、人员和物料）、整改问题（如负责人、状态和复查结果）及模板保存在应用的本机存储中。记录、查找和使用这些内容无需登录或连接反馈服务。',
        ],
      },
      {
        heading: '拍照、系统选照与本机删除',
        paragraphs: [
          '在日报或新增整改问题里添加照片时，您可以使用相机拍摄，或使用 iOS 系统照片选择器选择照片。应用通过 iOS 使用相机或照片图库，并把您拍摄或选择的图片副本保存到应用的本机存储中。照片副本会在选取后写入，即使您稍后取消编辑。',
          '删除日报会移除应用本机日志文件中的对应记录。删除日报或整改问题时，已写入的照片副本不会随记录一同删除。',
        ],
      },
      {
        heading: '生成和主动分享 PDF',
        paragraphs: [
          'PDF 在本机生成，包含日报字段、整改问题文字和照片总数。PDF 不嵌入照片图像。1.1 版在编辑页点按导出时先保存草稿，生成文件后打开 iOS 系统分享面板。2.0 版先预览 PDF，预览本身不保存草稿，从编辑页打开的预览中点按分享时才保存草稿并打开分享面板。历史记录入口使用已保存的日报。您可以选择是否分享文件及分享到何处。',
        ],
      },
      {
        heading: '打开反馈页和查询反馈历史',
        paragraphs: [
          '首次打开设置中的反馈页时，如本机尚无反馈标识，应用会生成并保存一个随机 UUID，后续查询继续使用该标识。即使您从未提交过反馈，进入该页也会尝试通过 HTTPS 发送 App Store 编号、反馈 UUID（请求中的设备标识）、页码和每页条数，以查询该标识对应的反馈、状态和回复。下拉刷新、加载更多及提交成功后刷新列表时也会查询。反馈无需登录。',
          '1.1 版将反馈查询和提交发往 api-dh.hao-tools.com。2.0 版将两者发往 api.yxcit.cn。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '您点按提交时，应用会通过 HTTPS 发送反馈标题、正文和联系方式字段。标题和正文必填，联系方式可选填，未填写时发送空字符串。应用还会发送 App Store 编号，以及可用的应用包标识、应用名称、应用版本、iOS 版本、通用设备型号、系统语言和地区。同一个反馈 UUID 同时作为请求中的用户标识和设备标识。',
          '查询和提交反馈都不会自动附带日报、整改问题、模板、现场照片或导出的 PDF。您自行填入反馈表单的内容会随提交发送。',
        ],
      },
      {
        heading: '联系',
        paragraphs: ['如对本隐私政策有疑问，请通过以下邮箱联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Construction Daily Log 2026 Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Construction Daily Log 2026 iOS app (App Store ID 6780661573).',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: 'Simplified Chinese', en: 'English' },
    sections: [
      {
        heading: 'Daily logs, issues, and templates on your device',
        paragraphs: [
          'The app stores the daily logs you enter (such as project, date, weather, progress, personnel, and materials), corrective-action records (such as assignee, status, and review results), and templates in its local storage on your device. You can record, find, and use this information without signing in or connecting to the feedback service.',
        ],
      },
      {
        heading: 'Taking and selecting photos, and deleting records',
        paragraphs: [
          'When you add a photo to a daily log or a new issue, you can take it with the camera or choose it with the iOS system photo picker. The app accesses the camera or photo library through iOS and saves a copy of the photo in its local storage. The copy is saved after you take or select the photo, even if you later cancel editing.',
          'Deleting a daily log removes its record from the app’s local log file. Deleting a daily log or issue does not also delete the photo copies that have already been saved.',
        ],
      },
      {
        heading: 'Creating and choosing to share a PDF',
        paragraphs: [
          'The app creates the PDF on your device. It contains log fields, issue text, and the total number of photos. It contains no photo images. In version 1.1, exporting from the editor saves your draft before opening the iOS share sheet for the generated PDF. In version 2.0, you can preview the PDF without saving the draft. When you tap Share in a preview opened from the editor, the app saves the draft and opens the share sheet. The history view uses an existing saved log. You choose whether and where to share the file.',
        ],
      },
      {
        heading: 'Opening feedback and retrieving feedback history',
        paragraphs: [
          'When you first open the feedback page in Settings, the app creates and saves a random UUID on your device if it has no feedback identifier yet. It reuses that identifier for later requests. Even if you have never submitted feedback, opening this page attempts to send the App Store ID, the feedback UUID (used as the device identifier in the request), the page number, and the page size over HTTPS to retrieve feedback, status, and replies for that identifier. Pulling to refresh, loading more entries, and refreshing after a successful submission also make this request. Feedback does not require signing in.',
          'Version 1.1 sends feedback history requests and submissions to api-dh.hao-tools.com. Version 2.0 sends both to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Choosing to submit feedback',
        paragraphs: [
          'When you tap Submit, the app sends your feedback title, message, and the contact field over HTTPS. The title and message are required. Contact details are optional, and the app sends an empty string if the field is left blank. The app also sends the App Store ID and, when available, the bundle identifier, app name, app version, iOS version, general device model, system language, and region. It uses the same feedback UUID as both the user identifier and device identifier in the request.',
          'Retrieving or submitting feedback does not automatically attach your daily logs, issues, templates, site photos, or exported PDFs. Any information you enter into the feedback form is sent with your submission.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['If you have questions about this privacy policy, contact us at the email address below.'],
      },
    ],
  },
}
