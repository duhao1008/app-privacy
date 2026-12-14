import type { Policy } from './homePowerCostPolicy'

export const siteChangeLedgerPolicies: Record<'zh' | 'en', Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '工程签证台账与变更记录2026 隐私政策',
    scope: '本政策适用于工程签证台账与变更记录2026 iOS 应用（App Store 编号 6789365977）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: '本机台账与证据照片',
        paragraphs: [
          '应用将您录入的工程签证和变更记录保存在本机，包括项目、签证编号、日期、施工部位、责任单位、状态、变更原因、工程量、金额与工期影响、审批节点、退回原因和附件清单。您可以在本机录入、查找和筛选这些记录。',
          '您可以通过 iOS 系统照片选择器为已保存的记录选择照片。成功导入后，应用在本机保存 JPEG 副本，并在台账中记录文件名。删除照片或台账记录时，应用会移除相应引用，并尝试移除应用保存的照片副本。系统相册原图仍由图库保留。',
        ],
      },
      {
        heading: '核对、导出和分享筛选结果',
        paragraphs: [
          'TXT 摘要和 JSON 文件均在本机生成，范围为您选择导出时的筛选结果。TXT 含生成时间、记录数量、合计金额及每条记录的台账文字，包括附件清单。TXT 不含照片图像或文件名。JSON 含台账字段、记录标识、创建和更新时间，照片相关数据只有文件名。',
          '2.0 在生成文件前读取当前筛选结果，提示留空的签证编号、项目名称和附件清单文字。您可以带着提示继续。取消核对不会生成导出文件，也不会改动记录、照片或筛选条件。两版均由您决定是否通过 iOS 系统分享面板分享文件，以及分享到何处。',
        ],
      },
      {
        heading: '1.1 版反馈',
        paragraphs: [
          '打开设置中的反馈页时，应用会生成或复用保存在本机的随机 UUID，并尝试通过 HTTPS 向 api-dh.hao-tools.com 发送 App Store 编号、作为设备标识的 UUID、页码及每页条数，以查询反馈记录和回复。下拉刷新和提交成功后刷新列表时也会查询。',
          '主动提交时，应用向同一服务发送您填写的标题、正文及联系方式字段，以及 App Store 编号。联系方式选填，留空时发送空字符串。同一个 UUID 用作用户标识和设备标识。应用还会发送可用的应用包标识、应用名称、应用版本、iOS 版本、通用设备型号、系统语言和地区。',
        ],
      },
      {
        heading: '2.0 版反馈',
        paragraphs: [
          '应用使用 api.yxcit.cn 上的现有 HTTPS 反馈服务。应用复用本机已保存的有效反馈 UUID。没有有效标识时，打开或刷新反馈页会显示空列表，应用不会生成标识或发送反馈请求。您首次主动提交时，应用先在本机生成并保存一个随机 UUID，再尝试发送。提交失败或结果不确定时，应用保留这个标识，供您查询反馈历史。',
          '主动提交时，应用发送 App Store 编号、作为设备标识的反馈 UUID，以及您填写的标题和正文。联系方式为自由文本选填项。应用只在去除首尾空白后仍有内容时发送联系方式。',
          '已有有效标识时，进入反馈页、下拉刷新、重试、加载更多及提交成功后刷新都会发起查询。应用发送 App Store 编号、反馈 UUID、页码和每页条数，以显示相关反馈、状态、回复及提交时间。提交结果不确定时，应用会提示您先查看反馈列表，不会自动重发。',
        ],
      },
      {
        heading: '提交建议与反馈',
        paragraphs: [
          '如需提出建议或就应用使用反馈，可打开应用的设置并使用「建议与反馈」表单。两版均无需登录。反馈请求不会自动附带台账、证据照片或导出文件。',
        ],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Site Change Ledger 2026 Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Site Change Ledger 2026 iOS app (App Store ID 6789365977).',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: 'Simplified Chinese', en: 'English' },
    sections: [
      {
        heading: 'Ledger records and evidence photos on your device',
        paragraphs: [
          'The app stores the construction change records you enter on your device. These can include the project, change record number, date, work location, responsible organization, status, reason for the change, quantities, cost and schedule impacts, approval step, reason for return, and attachment list. You can enter, find, and filter these records on your device.',
          'You can use the iOS photo picker to choose photos for a saved record. When a photo is successfully imported, the app saves a JPEG copy on your device and records its filename in the ledger. Deleting a photo or ledger record removes the corresponding references, and the app attempts to remove the copies it saved. The originals remain in the system photo library.',
        ],
      },
      {
        heading: 'Reviewing, exporting, and sharing filtered results',
        paragraphs: [
          'The app creates TXT and JSON files on your device from the results of your filters when you choose to export. TXT includes the generation time, record count, total amount, and the text fields of each record, including the attachment list. It contains no photo images or filenames. JSON includes the ledger fields, record identifiers, and creation and update times. The only photo data in JSON is the filenames.',
          'Before creating the file, version 2.0 reads the filtered results and flags blank change record numbers, project names, and attachment list text. You can continue with the export. Canceling the review creates no export file and leaves your records, photos, and filters unchanged. In both versions, you choose whether and where to share the file in the iOS share sheet.',
        ],
      },
      {
        heading: 'Feedback in version 1.1',
        paragraphs: [
          'When you open the feedback page in Settings, the app creates or reuses a random UUID stored on your device. It attempts to send the App Store ID, the UUID as the device identifier, the page number, and the page size to api-dh.hao-tools.com over HTTPS to retrieve feedback and replies. Pulling to refresh and refreshing after a successful submission also make this request.',
          'When you choose to submit feedback, the app sends your title, message, contact field, and the App Store ID to the same service. Contact details are optional. The app sends an empty contact field if you leave it blank. The same UUID serves as both the user and device identifiers. The app also sends the bundle identifier, app name, app version, iOS version, general device model, system language, and region when available.',
        ],
      },
      {
        heading: 'Feedback in version 2.0',
        paragraphs: [
          'The app uses the existing HTTPS feedback service at api.yxcit.cn and reuses any valid feedback UUID stored on your device. When there is no valid identifier, opening or refreshing the feedback page shows an empty list without creating an identifier or sending a feedback request. When you first choose to submit feedback, the app creates and saves a random UUID on your device before attempting to send the feedback. It keeps that identifier if submission fails or the result is uncertain, so you can check the feedback history.',
          'When you choose to submit feedback, the app sends the App Store ID, the feedback UUID as the device identifier, and the title and message you enter. Contact details are an optional free-text field. The app sends that field only if it contains text after trimming leading and trailing space.',
          'With a valid identifier, opening the feedback page, pulling to refresh, retrying, loading more, and refreshing after a successful submission make a request. The app sends the App Store ID, feedback UUID, page number, and page size to display the associated feedback, status, replies, and submission times. If the submission result is uncertain, the app asks you to check the feedback list first and does not resend automatically.',
        ],
      },
      {
        heading: 'Sending feedback',
        paragraphs: [
          'To send suggestions or feedback about using the app, open Settings and use the in-app feedback form. Neither version requires sign-in. Feedback requests do not automatically attach ledger records, evidence photos, or exported files.',
        ],
      },
    ],
  },
}
