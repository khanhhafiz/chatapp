import 'package:app/controllers/chatController.dart';
import 'package:app/controllers/chatMessageController.dart';
import 'package:app/models/chatModel.dart';
import 'package:app/models/userModel.dart';
import 'package:app/screens/chatMessageScreen.dart';
import 'package:app/utils/global.dart' as g;
import 'package:get/get.dart';

class SelectUserController extends GetxController {
  List<UserModel> userList = [];
  @override
  void onInit() {
    super.onInit();
    init();
  }

  Future init() async {
    try {
      await g.apiHelelper.getUsers().then((value) {
        if (value != null) {
          userList.addAll(value);
          update();
        }
      });
    } catch (e) {
      print("Exception: init(): $e");
    }
  }

  Future selectUser({required int receiverId}) async {
    try {
      await g.apiHelelper.chatInsert(receiverId: receiverId).then((value) {
        if (value != null && value.isNotEmpty) {
          Get.back();
          Get.delete<ChatMessageController>();
          Get.put(ChatMessageController(activeChat: value.first));
          Get.to(() => ChatMessageScreen());
        }
      });
    } catch (e) {
      print("Exception: selectUser(): $e");
    }
  }
}
