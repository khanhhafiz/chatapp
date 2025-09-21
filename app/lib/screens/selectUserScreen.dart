import 'package:app/controllers/chatController.dart';
import 'package:app/controllers/selectUserController.dart';
import 'package:flutter/material.dart';
import 'package:get/get.dart';

class SelectUserScreen extends StatelessWidget {
  final userCon = Get.put(SelectUserController());

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text("Select User to Chat"),
        leading: const SizedBox(),
      ),
      body: GetBuilder<SelectUserController>(
        builder: (con) {
          return Padding(
            padding: const EdgeInsets.all(20.0),
            child: ListView.builder(
              shrinkWrap: true,
              itemCount: userCon.userList.length,
              itemBuilder: (con, index) {
                return ListTile(
                  title: Text(
                    "${userCon.userList[index].firstName} ${userCon.userList[index].lastName}",
                  ),
                  onTap: ()async{
                    await userCon.selectUser(receiverId: userCon.userList[index].id!);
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
