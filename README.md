<p align="center">
  <a href="https://yezang369.github.io/ye_zang/"><img src="https://raw.githubusercontent.com/yezang369/ye_zang/main/docs/banner.webp" alt="白龙 Q · Windows 桌面伙伴" width="100%"></a>
</p>

<p align="center">
  <a href="https://github.com/yezang369/ye_zang/releases/download/v0.8.1/Bailong-Q-0.8.1-Windows.zip"><img src="https://raw.githubusercontent.com/yezang369/ye_zang/main/docs/download.png" alt="下载 Windows 版 ZIP · 6.91 MB" width="316"></a>
</p>

<p align="center"><a href="https://yezang369.github.io/ye_zang/">产品主页</a>　·　<a href="https://yezang369.github.io/ye_zang/#demo">动画演示</a>　·　<a href="https://yezang369.github.io/ye_zang/#guide">图文安装教程</a></p>

# 白龙 Q · Bailong Q

**0.8.1　Windows 社区语音版**　·　中文气泡　·　180 条本地语音　·　可选的单对话联动

试试说“今天好开心呀”，再试“今天开心不起来”。白龙会提取至多两个关键词，切换表情，给出一句简短回应。移动鼠标让她看向你，也可以手动眨眼、轻跳、切换全身与近景。

<p align="center"><a href="https://yezang369.github.io/ye_zang/#demo"><img src="https://raw.githubusercontent.com/yezang369/ye_zang/main/docs/demo.gif" width="316" alt="白龙 Q 的真实试聊动画，从开心、困倦到眨眼"></a></p>

## 图文安装教程

<p align="center"><a href="https://yezang369.github.io/ye_zang/#guide"><img src="https://raw.githubusercontent.com/yezang369/ye_zang/main/docs/install.png" alt="下载 ZIP 后完整解压。打开 index.html 试聊。可选桌面安装需要在兼容的 Windows 环境中运行 install.cmd。" width="100%"></a></p>

## 先听一句

1. 下载 [**Bailong-Q-0.8.1-Windows.zip**](https://github.com/yezang369/ye_zang/releases/download/v0.8.1/Bailong-Q-0.8.1-Windows.zip)，完整解压到本机。
2. 用支持 WebGL 和 Web Audio 的浏览器打开 **index.html**。如未自动跳转，打开 `plugins/bailong-q-voice/assets/panel.html`。
3. 点「试聊」，输入一句话。点「重播」只听一次，或点「开启语音」让新气泡自动播放。右上角偏好可调音量。每次打开默认静音。

浏览器试聊可以离线使用，不会读取桌面会话。声音为预先合成的中文气泡，口型随声音变化。只播放有对应音频的短句，不朗读整段聊天，不使用麦克风，无须运行语音模型。

## 安装到桌面

仅适用于支持本地插件的 Windows 桌面工作环境。需要 Node.js 22 或更新版本、可用的 Codex CLI，以及允许安装本地插件的工作区。某些桌面安装已附带运行环境。仅使用浏览器体验可跳过安装。

1. 保存好解压文件夹。确认来源后双击 **install.cmd**，无需管理员权限。安装程序将白龙复制到当前用户的本地插件来源 `bailong-voice-community`，再调用本机 Codex CLI 安装。
2. 重新打开桌面客户端的本地会话。从新建内容菜单选择「白龙 Q · 语音版」，或输入“打开白龙语音版”。可用入口取决于桌面版本、账号与工作区权限。
3. 如果装有白龙的其他版本，请只启用需要的版本，以免同一请求出现多个候选工具。社区版不会沿用其他版本的对话绑定。

## 自己选择要跟随的对话

初次安装不绑定任何对话。仅在希望联动的本机工作会话里提出“把白龙语音版联动到这条对话”。每个 Windows 用户同时只绑定一条，重新绑定会替换旧选择。绑定会保留到主动解除，切换聊天不会自动改绑。

- 看到「联动中」后，面板会从所选对话最近两轮的摘要中提取用户文字及助手正式回复，按顺序显示气泡。初次打开只显示最新一条，长时间离开不会补播全部内容。
- 如果桌面环境无法识别当前标签，会提示「跟随已绑定对话」。此时可能显示其他标签中已绑定的内容，确认后再点。即使只显示关键词，也可能暴露谈话主题。
- 点右上角暂停，或隐藏面板即可停止查询。要移除绑定，请在本地工作会话说“解除白龙语音版联动”，或在解压目录运行 `node plugins/bailong-q-voice/server/bind.cjs --off`。
- 若版本不支持本地对话接口，或管理员限制插件，仍可使用离线试聊。请勿绕过工作区的限制。

## 卸载与反馈

双击 **uninstall.cmd**，可解除社区版对话绑定并从当前用户的插件列表移除本版。本机原始解压文件和插件来源副本会保留。若直接在客户端移除，请先解除绑定。

免费下载安装和使用。白龙无需额外的 API 密钥，主聊天和桌面操作的用量按所在平台规则处理。这是独立社区项目，未获 OpenAI 商店审核或背书。

[隐私与反馈删除](plugins/bailong-q-voice/PRIVACY.md) · [使用范围](NOTICE.md) · [第三方组件](plugins/bailong-q-voice/THIRD-PARTY-NOTICES.txt) · [联系支持](mailto:1169797335@qq.com)

反馈请提供版本、复现步骤与虚构的示例短句。不要发送私人聊天、绑定文件、账号凭据或未遮挡的屏幕截图。

## English

Bailong Q is a free Windows companion for short Chinese phrases. Extract the ZIP, open **index.html** in a WebGL and Web Audio browser, select **试聊** and type “今天好开心呀”. Press **重播** to replay once or **开启语音** to enable 180 prerecorded synthetic responses. No microphone, model download or API key is required. The offline preview has no access to chats.

For optional desktop integration, use **install.cmd** with a compatible local desktop workspace, Codex CLI and Node.js 22+. Voice and linking start off. Request linking only in the intended local thread. The visible panel can read summaries from the two most recent turns of that one conversation. When the host provides no thread identity, confirming may show content from a different tab. Pause, hide or unlink to stop. **uninstall.cmd** unlinks and removes the community registration. Original files remain on disk. See the privacy notice before linking. Host permissions, availability and usage limits apply.
