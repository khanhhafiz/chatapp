// ignore_for_file: file_names, avoid_print

class UserModel {
  int? id;
  String? firstName;
  String? lastName;
  String? email;
  String? password;

  UserModel();

  UserModel.fromJson(Map<String, dynamic> json) {
    try {
      id = json['id'];
      firstName = json['firstName'] ?? '';
      lastName = json['lastName'] ?? '';
      email = json['email'] ?? '';
      password = json['password'] ?? '';
    } catch (e) {
      print("Exception - UsertModel.dart - UserModel.fromJson():$e");
    }
  }

  Map<String, dynamic> toJson() => {
    "id": id,
    "firstName": firstName,
    "lastName": lastName,
    "email": email,
    "password": password,
  };
}
