import 'package:app/controllers/splashController.dart';
import 'package:app/screens/chatScreen.dart';
import 'package:app/screens/loginScreen.dart';
import 'package:app/utils/global.dart' as g;
import 'package:flutter/material.dart';
import 'package:get/get.dart';

void main() async {
  // SplashController con = 
  Get.put(SplashController());
  runApp(const MainApp());
}

class MainApp extends StatelessWidget {
  const MainApp({super.key});

  @override
  Widget build(BuildContext context) {
    return GetMaterialApp(
      debugShowCheckedModeBanner: false,
      title: 'Chat App',
      theme: ThemeData.light(),
      darkTheme: ThemeData.dark(),
      themeMode: ThemeMode.system,
      home: g.isLoggedIn() ? ChatScreen() : LoginScreen(),
    );
  }
}
