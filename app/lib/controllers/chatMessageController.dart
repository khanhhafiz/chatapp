import 'package:app/models/chatMessageModel.dart';
import 'package:app/models/chatModel.dart';
import 'package:app/utils/global.dart' as g;
import 'package:flutter/widgets.dart';
import 'package:get/get.dart';
import 'package:socket_io_client/socket_io_client.dart';

class ChatMessageController extends GetxController {
  List<ChatMessageModel> chatMessageList = [];
  ChatModel? activeChat;
  final msgController = TextEditingController();
  final msgFocusNode = FocusNode();
  bool isTyping = false;
  bool showTypingGif = false;
  ScrollController scrollController = ScrollController();
  ChatMessageModel? editChatMessageModel;

  ChatMessageController({required this.activeChat});

  @override
  void onInit() {
    super.onInit();
    init();
  }

  // @override
  // void onClose() {
  //   g.socket.disconnect();
  // }

  Future init() async {
    try {
      g.socket.onConnect((_) {
        g.socket.emit('join_chat', activeChat!.id!);

        g.socket.on('receive_message', (data) {
          chatMessageList.add(ChatMessageModel.fromJson(data));
          update();
           Future.delayed(Duration(milliseconds: 100)).whenComplete(() {
            scrollController.jumpTo(scrollController.position.maxScrollExtent);
            update();
          });
         
        });

        g.socket.on('update_edited_message', (data) {
          ChatMessageModel temp = ChatMessageModel.fromJson(data);
          int ind = chatMessageList.indexWhere((e) => e.id == temp.id);
          if (ind > -1) {
            chatMessageList[ind].message = temp.message;
            chatMessageList[ind].updatedAt = temp.updatedAt;
          }
          update();
        });

        g.socket.on('show_typing', (data) {
          if (data["userId"] != g.userModel!.id) {
            showTypingGif = true;
            update();
          }
        });

        g.socket.on('show_not_typing', (data) {
          if (data["userId"] != g.userModel!.id) {
            showTypingGif = false;
            update();
          }
        });
      });
      g.socket.onDisconnect((_) => print('disconnect'));
      await g.apiHelelper.getChatMessageGet(chatId: activeChat!.id!).then((value) {
        if (value != null) {
          chatMessageList.addAll(value);
          update();
          Future.delayed(Duration(milliseconds: 300)).whenComplete(() {
            scrollController.jumpTo(scrollController.position.maxScrollExtent);
            update();
          });
        }
      });
    } catch (e) {
      print("Exception: init(): $e");
    }
  }

  Future sendMessage() async {
    try {
      if (msgController.text.trim().isNotEmpty) {
        if (editChatMessageModel == null) {
          g.socket.emit('send_message', {"chatId": activeChat!.id!, "senderId": g.userModel!.id!, "message": msgController.text.trim()});
        } else {
          g.socket.emit('edit_message', {"chatId": activeChat!.id!, "chatMessageId": editChatMessageModel!.id!, "message": msgController.text.trim()});
          editChatMessageModel = null;
        }
        msgController.clear();
        update();
      }
    } catch (e) {
      print("Exception: sendMessage(): $e");
    }
  }

  Future editMessage({required int index}) async {
    try {
      if (chatMessageList[index].senderId == g.userModel!.id) {
        editChatMessageModel = chatMessageList[index];
        msgController.text = editChatMessageModel!.message!;
        FocusScope.of(Get.context!).requestFocus(msgFocusNode);
      }
    } catch (e) {
      print("Exception: editMessage(): $e");
    }
  }

  void onChanged(String value) {
    try {
      if (!isTyping) {
        isTyping = true;
        g.socket.emit('is_typing', {"userId": g.userModel!.id, "chatId": activeChat!.id!});
        update();
        Future.delayed(Duration(seconds: 1)).whenComplete(() {
          isTyping = false;
          g.socket.emit('is_not_typing', {"userId": g.userModel!.id, "chatId": activeChat!.id!});
          update();
        });
      }
    } catch (e) {
      print("Exception: onChanged(): $e");
    }
  }
}
