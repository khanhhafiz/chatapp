import 'package:app/controllers/chatController.dart';
import 'package:app/screens/loginScreen.dart';
import 'package:app/utils/global.dart' as g;
import 'package:flutter/material.dart';
import 'package:get/get.dart';

class RegisterController extends GetxController {
  final fNameController = TextEditingController();
  final lNameController = TextEditingController();
  final emailController = TextEditingController();
  final passwordController = TextEditingController();

  Future register() async {
    try {
      if (fNameController.text.trim().isNotEmpty &&
          lNameController.text.trim().isNotEmpty &&
          emailController.text.trim().isNotEmpty &&
          emailController.text.trim().isEmail &&
          passwordController.text.trim().isNotEmpty) {
        await g.apiHelelper
            .userRegister(
              firstName: fNameController.text.trim(),
              lastName: lNameController.text.trim(),
              email: emailController.text.trim(),
              password: passwordController.text.trim(),
            )
            .then((value) async {
              if (value != null) {
                Get.to(() => LoginScreen());
              }
            });
      }
    } catch (e) {
      print("Exception: register(): $e");
    }
  }
}
