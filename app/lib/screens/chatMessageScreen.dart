import 'package:app/controllers/chatMessageController.dart';
import 'package:app/utils/global.dart' as g;
import 'package:chat_bubbles/bubbles/bubble_special_three.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';

class ChatMessageScreen extends StatelessWidget {
  final chatMsgCon = Get.find<ChatMessageController>();

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(
          (chatMsgCon.activeChat != null)
              ? (chatMsgCon.activeChat!.senderId != g.userModel!.id)
                    ? chatMsgCon.activeChat!.sender!
                    : chatMsgCon.activeChat!.receiver!
              : "",
        ),
      ),
      body: GetBuilder<ChatMessageController>(
        builder: (con) {
          return SingleChildScrollView(
            controller: chatMsgCon.scrollController,
            child: Padding(
              padding: const EdgeInsets.all(20.0),
              child: Column(
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  ListView.builder(
                    shrinkWrap: true,
                    // reverse: true,
                    physics: NeverScrollableScrollPhysics(),
                    itemCount: chatMsgCon.chatMessageList.length,
                    itemBuilder: (con, index) {
                      String msg = chatMsgCon.chatMessageList[index].message!;
                      if(chatMsgCon.chatMessageList[index].createdAt != chatMsgCon.chatMessageList[index].updatedAt)
                      {
                        msg += " ✎";
                      }
                      bool isSender = (chatMsgCon.chatMessageList[index].senderId == g.userModel!.id);
                      return GestureDetector(
                        onDoubleTap: () {
                          chatMsgCon.editMessage(index: index);
                        },
                        child: BubbleSpecialThree(
                          text: msg,
                          color: Color(isSender ? 0xFF1B97F3 : 0xFFE8E8EE),
                          tail: ((index == (chatMsgCon.chatMessageList.length - 1)) || (chatMsgCon.chatMessageList[index].senderId != chatMsgCon.chatMessageList[index + 1].senderId)),
                          isSender: isSender,
                          textStyle: TextStyle(color: isSender ? Colors.white : Colors.black, fontSize: 16),
                        ),
                      );
                    },
                  ),
                ],
              ),
            ),
          );
        },
      ),
      bottomNavigationBar: GetBuilder<ChatMessageController>(
        builder: (con) {
          return Padding(
            padding: const EdgeInsets.all(8.0),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (chatMsgCon.showTypingGif) Image.asset("assets/images/typing-chatting.gif", height: 30, width: 70),
                Row(
                  children: [
                    Expanded(
                      child: TextField(
                        onChanged: (value) {
                          chatMsgCon.onChanged(value);
                        },
                        controller: chatMsgCon.msgController,
                        focusNode: chatMsgCon.msgFocusNode,
                        decoration: InputDecoration(labelText: "Type a message..."),
                      ),
                    ),
                    IconButton(
                      onPressed: () async {
                        await chatMsgCon.sendMessage();
                      },
                      icon: Icon(Icons.send),
                    ),
                  ],
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
