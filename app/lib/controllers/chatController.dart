import 'package:app/controllers/chatMessageController.dart';
import 'package:app/models/chatModel.dart';
import 'package:app/screens/chatMessageScreen.dart';
import 'package:app/screens/loginScreen.dart';
import 'package:app/utils/global.dart' as g;
import 'package:get/get.dart';

class ChatController extends GetxController {
  List<ChatModel> chatList = [];

  @override
  void onInit() {
    super.onInit();
    init();
  }

  Future init() async {
    try {
      await g.apiHelelper.getChats().then((value) {
        if (value != null) {
          chatList.addAll(value);
          update();
        }
      });
    } catch (e) {
      print("Exception: init(): $e");
    }
  }

  Future logout() async {
    try {
      await g.apiHelelper.userLogout().then((value) async{
        if (value) {
          await g.deleteUser();
          Get.to(()=> LoginScreen());
        }
      });
    } catch (e) {
      print("Exception: logout(): $e");
    }
  }

  Future chatOnTap({required int index}) async {
    try {
      Get.delete<ChatMessageController>();
      Get.put(ChatMessageController(activeChat: chatList[index]));
      Get.to(() => ChatMessageScreen());
    } catch (e) {
      print("Exception: chatOnTap(): $e");
    }
  }
}
