import 'package:app/controllers/loginController.dart';
import 'package:app/controllers/registerController.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';

class RegisterScreen extends StatelessWidget {
  final registerCon = Get.put(RegisterController());

  RegisterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Register")),
      body: GetBuilder<RegisterController>(
        builder: (con) {
          return Padding(
            padding: const EdgeInsets.all(20.0),
            child: Column(
              children: [
                TextField(
                  controller: registerCon.fNameController,
                  decoration: InputDecoration(labelText: "First Name"),
                ),
                TextField(
                  controller: registerCon.lNameController,
                  decoration: InputDecoration(labelText: "Last Name"),
                ),
                TextField(
                  controller: registerCon.emailController,
                  decoration: InputDecoration(labelText: "Email"),
                ),
                TextField(
                  controller: registerCon.passwordController,
                  decoration: InputDecoration(labelText: "Password"),
                  obscureText: true,
                ),
                SizedBox(height: 20),
                ElevatedButton(
                  onPressed: () async {
                    await con.register();
                  },
                  child: Text("Register"),
                ),
              ],
            ),
          );
        },
      ),
    );
  }
}
