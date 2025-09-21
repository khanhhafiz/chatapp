import 'package:app/controllers/chatController.dart';
import 'package:app/screens/chatScreen.dart';
import 'package:app/utils/global.dart' as g;
import 'package:flutter/material.dart';
import 'package:get/get.dart';

class LoginController extends GetxController {
  final emailController = TextEditingController();
  final passwordController = TextEditingController();

  Future login() async {
    try {
      if (emailController.text.trim().isNotEmpty &&
          emailController.text.trim().isEmail &&
          passwordController.text.trim().isNotEmpty) {
        await g.apiHelelper
            .userLogin(
              username: emailController.text.trim(),
              password: passwordController.text.trim(),
            )
            .then((value) async {
              if (value != null) {
                await g.saveUser(value);
                await g.getUser();
                Get.clearRouteTree();
                Get.put(ChatController());
                 Get.to(() => ChatScreen());
              }
            });
      }
    } catch (e) {
      print("Exception: login(): $e");
    }
  }
}
