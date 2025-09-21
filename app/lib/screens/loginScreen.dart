import 'package:app/controllers/loginController.dart';
import 'package:app/screens/registerScreen.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';

class LoginScreen extends StatelessWidget {
  final loginCon = Get.put(LoginController());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text("Login")),
      body: GetBuilder<LoginController>(
        builder: (con) {
          return Padding(
            padding: const EdgeInsets.all(20.0),
            child: Column(
              children: [
                TextField(
                  controller: loginCon.emailController,
                  decoration: InputDecoration(labelText: "Email"),
                ),
                TextField(
                  controller: loginCon.passwordController,
                  decoration: InputDecoration(labelText: "Password"),
                  obscureText: true,
                ),
                SizedBox(height: 20),
                ElevatedButton(
                  onPressed: () async {
                    await con.login();
                  },
                  child: Text("Login"),
                ),
                SizedBox(height: 20),
                ElevatedButton(
                  onPressed: () async {
                    Get.to(() => RegisterScreen());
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
