# 白龙 Q 社区语音版 0.8.1 数据说明 · Privacy

语音只播放随包提供的本机合成气泡，不启用麦克风，不把聊天原文交给语音服务。允许本地存储时保存音量值，重新打开默认静音。共享屏幕或空间时请注意气泡文字和声音可能透露话题。

本地试聊和动画在设备内处理，不接入广告、分析或外部模型服务。通过主对话发起的工具调用由宿主按其政策处理。试聊不保存输入原文。浏览器在允许时保留镜头和互动偏好。

可选的对话联动只在用户明确要求绑定后启用。绑定助手在当前 Windows 用户的 LocalAppData/BailongQCommunity/plugin-link.json 保存一个会话标识和本次绑定的随机标记。若桌面运行环境提供会话标识且与绑定不符，停止跟随。若没有提供，必须在该面板确认跟随指定的对话，此时无法核实当前聊天标签。确认状态仅保留在当前面板内。打开的插件面板通过 MCP 请求本机工具，工具通过 Codex App Server 读取最近两轮的摘要，选择用户文字及正式回复。原文仅短时用于词典匹配。应用只返回有限标签、表情、短句、视线、消息角色、临时绑定标记和事件号。白龙不上传、出售或保存对话全文。面板隐藏或暂停后停止查询，忽略尚未完成的请求结果。取消绑定会移除本机标识。不要在同一 Windows 用户下共享敏感对话的联动。若不使用联动，面板可独立运行。

Local reactions run on the device. No external analytics, model endpoints or advertising services are used by this plugin. The host processes the main conversation and tool calls under its own policies. Optional linking stores one thread identifier and a random binding marker for the local OS user. Views without a thread identity require an explicit click to follow the selected thread. That thread may differ from the active chat. The helper reads recent user and final assistant messages through the local desktop runtime, derives a dictionary reaction and discards the text. Unlink to remove the identifier. The panel may remember display preferences locally.

## 支持与删除请求 · Support

自愿反馈请联系 1169797335@qq.com。仅使用必要的发件地址、显示名称、时间、主题、正文及附件处理问题或隐私请求。请勿提供私人聊天、密钥、证件或未遮挡的截图。使用原邮箱注明原主题和大致日期，可申请查询、更正或提前删除。核实后尽快回复。问题处理完并通知用户即结案，在结案后 30 天内清理支持方可控副本，必要的争议或法定留存除外。邮件服务商和宿主各自管理其记录。卸载目录中的卸载脚本会移除社区版绑定，直接从插件管理中移除前请先解绑。

Optional feedback goes to 1169797335@qq.com. Sender details, timestamps, messages and attachments are used for support only. Contact us from the original address for access, correction or early deletion. We remove copies under our control within 30 days of case closure, except where needed for legal or dispute resolution. Mail providers and the host manage their own records. This edition plays embedded synthetic clips only. It does not use the microphone.
