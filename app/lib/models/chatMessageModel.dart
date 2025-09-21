// ignore_for_file: file_names, avoid_print

class ChatMessageModel {
  int? id;
  int? chatId;
  int? senderId;
  String? message;
  DateTime? createdAt;
  DateTime? updatedAt;

  ChatMessageModel();

  ChatMessageModel.fromJson(Map<String, dynamic> json) {
    try {
      id = json['id'];
      chatId = json['chatId'];
      senderId = json['senderId'];
      message = json['message'];
      createdAt = DateTime.parse(json['createdAt']) ;
      updatedAt = DateTime.parse(json['updatedAt']) ;
    } catch (e) {
      print("Exception - UsertModel.dart - ChatMessageModel.fromJson():$e");
    }
  }

  // Map<String, dynamic> toJson() => {
  //   "id": id,
  //   "senderId": firstName,
  //   "lastName": lastName,
  //   "email": email,
  //   "password": password,
  // };
}
