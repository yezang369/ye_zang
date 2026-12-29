# 白龙 Q · 0.8.1 社区语音版

打开 assets/panel.html 即可离线试聊。点「重播」只听一句，点「开启语音」启用本次面板的连续语音，偏好可调音量。180 条气泡由 AI 合成，播放不需要下载模型。

桌面使用请完整解压发布包，阅读根目录 README.md 并双击 install.cmd。在兼容的本地会话中可说“打开白龙语音版”。只有明确提出“把白龙语音版联动到这条对话”才会保存所选会话。可见面板会读取该会话最近两轮摘要用于本地关键词、表情和气泡。无会话标识时请确认所选聊天后再按「跟随已绑定对话」。暂停或隐藏即可停止查询。可说“解除白龙语音版联动”，或从此目录运行 `node server/bind.cjs --off`。在根目录使用 uninstall.cmd 卸载社区版。

[隐私说明](PRIVACY.md) · [组件许可](THIRD-PARTY-NOTICES.txt) · [开发者支持](mailto:1169797335@qq.com)

Offline playback uses 180 synthetic clips. Local desktop linking is optional and follows only one explicitly selected conversation. Read the privacy notice before enabling this feature.
