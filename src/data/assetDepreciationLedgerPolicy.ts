import type { Policy } from './homePowerCostPolicy'

export const assetDepreciationLedgerPolicies: Record<'zh' | 'en', Policy> = {
  zh: {
    lang: 'zh-Hans',
    title: '固定资产折旧台账隐私政策',
    scope: '本政策适用于固定资产折旧台账 iOS 应用（App Store 编号 6780490620）的 1.1 和 2.0 版本。',
    navigationLabel: '隐私政策语言',
    languageNames: { zh: '简体中文', en: 'English' },
    sections: [
      {
        heading: '本机资产记录和照片',
        paragraphs: [
          '应用在设备上保存您录入的资产名称、编号、部门、类别、购入金额、启用日期、折旧年限、残值率、备注及处置和归档状态，并记录资产标识和创建、更新时间。应用也在本机保存语言和显示偏好。记录、筛选和计算折旧无需登录或连接反馈服务。',
          '当您在资产编辑页选择添加照片时，应用通过 iOS 照片选择器读取您选取的一张图片。保存资产时，应用把该图片的 JPEG 副本随记录保存在设备上。您可删除资产记录，也可移除记录中的照片后保存。',
        ],
      },
      {
        heading: '2.0 版按月折旧试算',
        paragraphs: [
          '您可在资产详情选择年和月，在设备上根据该资产的购入金额、残值率、启用年月和折旧年限计算月折旧、累计折旧、账面净值和剩余月份。所选年月仅用于当前试算页面。试算无需联网，不改写资产记录，也不会改变普通详情、单项复制或 CSV 的当前月口径。',
        ],
      },
      {
        heading: '主动复制与分享',
        paragraphs: [
          '点按单项复制时，应用把这项资产的名称、编号、部门、类别和当前月折旧摘要写入 iOS 剪贴板。您自行选择在何处粘贴。',
          '点按导出时，应用生成当前搜索和筛选结果的 CSV，并在 iOS 系统分享面板中提供该文件。没有筛选条件时，CSV 可包含全部资产。CSV 含台账字段、当前月折旧结果、处置和归档状态及备注。您自行选择分享或保存目标。复制内容和 CSV 均不含照片。',
        ],
      },
      {
        heading: '查询反馈历史',
        paragraphs: [
          '设置中的反馈功能无需登录。首次打开反馈页面时，应用生成并在本机保存随机安装标识（UUID），已有标识时会继续使用。即使您从未提交过反馈，打开页面、下拉刷新或提交成功后刷新列表时，应用也会通过 HTTPS 发送 App Store 编号、安装标识、页码和每页条数，查询与该安装标识关联的反馈、处理状态和回复。应用请求第一页，每页最多 100 条。',
          '1.1 版通过 api-dh.hao-tools.com 查询和提交反馈，2.0 版通过 api.yxcit.cn 查询和提交反馈。',
        ],
      },
      {
        heading: '主动提交反馈',
        paragraphs: [
          '点按提交时，应用通过 HTTPS 发送您填写的标题、正文以及您选择提供的联系方式。应用还会随提交发送 App Store 编号、应用包标识、应用名称和版本、操作系统版本、通用设备型号、系统语言和地区。部分字段仅在系统或应用提供时发送。同一个安装 UUID 同时作为提交中的用户标识和设备标识。',
          '应用使用这些信息提交您的建议或问题，并显示处理状态和回复。查询和提交反馈时，应用不会自动附带资产记录、照片、剪贴板内容或 CSV 文件。您自行填写在反馈表单中的内容会随提交发送。',
        ],
      },
      {
        heading: '联系',
        paragraphs: ['如对本政策或反馈信息的使用有疑问，可通过下方邮箱联系。'],
      },
    ],
  },
  en: {
    lang: 'en',
    title: 'Fixed Asset Depreciation Ledger Privacy Policy',
    scope: 'This policy applies to versions 1.1 and 2.0 of the Fixed Asset Depreciation Ledger iOS app (App Store ID 6780490620).',
    navigationLabel: 'Privacy policy language',
    languageNames: { zh: 'Simplified Chinese', en: 'English' },
    sections: [
      {
        heading: 'Asset records and photos on your device',
        paragraphs: [
          'The app stores the asset name, code, department, category, purchase amount, start date, useful life, salvage rate, notes, and disposal and archive status you record. It also stores the asset identifier, creation and update times, and your language and display preferences on your device. Recording and filtering assets and calculating depreciation do not require signing in or connecting to the feedback service.',
          'When you add a photo in the asset editor, the app reads the single image you select using the iOS photo picker. When you save the asset, the app saves a JPEG copy with the record on your device. You can delete an asset record or remove its photo and save the record.',
        ],
      },
      {
        heading: 'Monthly depreciation estimates in version 2.0',
        paragraphs: [
          'From an asset’s details, you can choose a year and month to calculate monthly and accumulated depreciation, book value, and remaining months on your device using the purchase amount, salvage rate, start month, and useful life. The selected month is used only in the estimate view. The calculation does not require a network connection, change the stored asset, or change the current-month figures used in the regular details, single-asset copy, or CSV.',
        ],
      },
      {
        heading: 'Copying and sharing when you choose',
        paragraphs: [
          'When you copy a single asset, the app places its name, code, department, category, and current-month depreciation summary on the iOS clipboard. You choose where to paste it.',
          'When you tap Export, the app creates a CSV for all assets matching your current search and filters and presents the file in the iOS share sheet. With no search or filter applied, the CSV can include all assets. The CSV includes ledger fields, current-month depreciation figures, disposal and archive status, and notes. You choose where to share or save the file. The copied text and CSV do not include photos.',
        ],
      },
      {
        heading: 'Retrieving feedback history',
        paragraphs: [
          'Feedback in Settings does not require signing in. When you first open the feedback page, the app creates a random installation identifier (UUID) and saves it on your device. It reuses the identifier if it already exists. Opening the page, pulling to refresh, or refreshing the list after a successful submission sends the App Store ID, installation identifier, page number, and page size over HTTPS to retrieve feedback, status, and replies associated with that identifier, even if you have never submitted feedback. The app requests the first page with a page size of 100.',
          'Version 1.1 sends feedback history requests and submissions to api-dh.hao-tools.com. Version 2.0 sends them to api.yxcit.cn.',
        ],
      },
      {
        heading: 'Submitting feedback',
        paragraphs: [
          'When you tap Submit, the app sends your title, message, and any contact details you choose to provide over HTTPS. It also sends the App Store ID, bundle identifier, app name and version, operating system version, general device model, system language, and region. Some fields are sent only when available from the system or app. The app uses the same installation UUID as the user identifier and device identifier in the submission.',
          'The app uses this information to submit your suggestions or issues and show their status and replies. It does not automatically attach asset records, photos, clipboard contents, or CSV files when retrieving or submitting feedback. Anything you enter in the feedback form is sent with the submission.',
        ],
      },
      {
        heading: 'Contact',
        paragraphs: ['For questions about this policy or how feedback information is used, contact us at the email address below.'],
      },
    ],
  },
}
