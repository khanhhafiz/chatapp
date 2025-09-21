import 'package:app/controllers/chatController.dart';
import 'package:app/controllers/loginController.dart';
import 'package:app/screens/registerScreen.dart';
import 'package:app/screens/selectUserScreen.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';
import 'package:app/utils/global.dart' as g;

class ChatScreen extends StatelessWidget {
  final chatCon = Get.put(ChatController());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text("${g.userModel!.firstName}'s Chats"),
        leading: const SizedBox(),
        actions: [
           IconButton(
            onPressed: ()async {
              await chatCon.logout();
            },
            icon: Icon(Icons.logout),
          ),
          IconButton(
            onPressed: () {
              Get.to(() => SelectUserScreen());
            },
            icon: Icon(Icons.add),
          ),
        ],
      ),
      body: GetBuilder<ChatController>(
        builder: (con) {
          return Padding(
            padding: const EdgeInsets.all(20.0),
            child: ListView.builder(
              shrinkWrap: true,
              itemCount: chatCon.chatList.length,
              itemBuilder: (con, index) {
                return ListTile(
                  title: Text(
                    (chatCon.chatList[index].senderId != g.userModel!.id)
                        ? chatCon.chatList[index].sender!
                        : chatCon.chatList[index].receiver!,
                  ),
                  onTap: (){
                    chatCon.chatOnTap(index: index);
                  },
                );
              },
            ),
          );
        },
      ),
    );
  }
}
