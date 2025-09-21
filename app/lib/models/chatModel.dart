// ignore_for_file: file_names, avoid_print

class ChatModel {
  int? id;
  int? senderId;
  int? receiverId;
  DateTime? updatedAt;
  String? sender; 
  String? receiver; 

  ChatModel();

  ChatModel.fromJson(Map<String, dynamic> json) {
    try {
      id = json['id'];
      senderId = json['senderId'];
      receiverId = json['receiverId'];
      updatedAt = DateTime.parse(json['updatedAt']) ;
      sender = json['sender'];
      receiver = json['receiver'];
    } catch (e) {
      print("Exception - UsertModel.dart - ChatModel.fromJson():$e");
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
