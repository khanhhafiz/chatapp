import 'dart:convert';

import 'package:app/models/chatMessageModel.dart';
import 'package:app/models/chatModel.dart';
import 'package:app/models/userModel.dart';
import 'package:dio/dio.dart';
import 'package:app/utils/global.dart' as g;

class APIResult<T> {
  String? apiStatus;
  bool? isDisplayMessage;
  String? errorText;
  T? recordList;
  int? totalRecords;
  dynamic value;
  Error? error;

  APIResult({this.apiStatus, this.isDisplayMessage, this.errorText, this.recordList, this.totalRecords, this.value, this.error});

  // ignore: no_leading_underscores_for_local_identifiers
  factory APIResult.fromJson(Map<String, dynamic> json, T _recordList) => APIResult(
    apiStatus: json["api_status"].toString(),
    isDisplayMessage: json['isDisplayMessage'],
    errorText: (json["errors"] != null && json['errors'].isNotEmpty && json['errors']['error_text'] != null && json['errors']['error_text'] != '') ? json['errors']['error_text'] : '',
    recordList: _recordList,
    totalRecords: json["totalRecords"],
    value: json["value"],
    error: json["error"] != null ? Error.fromJson(json["error"]) : null,
  );
}

class Error {
  String? apiName;
  String? apiType;
  String? fileName;
  dynamic functionName;
  dynamic lineNumber;
  dynamic typeName;
  String? stack;

  Error({this.apiName, this.apiType, this.fileName, this.functionName, this.lineNumber, this.typeName, this.stack});

  factory Error.fromJson(Map<String, dynamic> json) =>
      Error(apiName: json["apiName"], apiType: json["apiType"], fileName: json["fileName"], functionName: json["functionName"], lineNumber: json["lineNumber"], typeName: json["typeName"], stack: json["stack"]);
}

dynamic getAPIResult<T>(final response, T recordList) {
  try {
    dynamic result;
    result = APIResult.fromJson(json.decode(response.body), recordList);
    result.status = response.statusCode.toString();
    return result;
  } catch (e) {
    print("Exception - apiHelper.dart - getAPIResult():$e");
  }
}

dynamic getAPIResultDio<T>(final response, T recordList) {
  try {
    dynamic result;
    result = APIResult.fromJson(response.data, recordList);
    return result;
  } catch (e) {
    print('Exception: dart getAPIResultDio(): ${e.toString()}');
  }
}

///////////////////////////////////
class ApiHelper {
  Future<UserModel?> userLogin({required String username, required String password}) async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}users/userLogin",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {"username": username, "password": password},
      );
      final data = response.data;
      if (response.statusCode == 200) {
        if (data["token"] != null) {
          await g.saveSessionToken(data["token"]);
          await g.getSessionToken();
        }
        if (data["recordList"]["user"] != null) {
          return UserModel.fromJson(data["recordList"]["user"]);
        } else {
          return null;
        }
      } else {
        return null;
      }
    } catch (e) {
      print('Exception: .dart userLogin(): ${e.toString()}');
      return null;
    }
  }

  Future<bool> userRegister({required String firstName, required String lastName, required String email, required String password}) async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}users/userInsert",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {
          "newUser": {"firstName": firstName, "lastName": lastName, "email": email, "password": password},
        },
      );
      final data = jsonDecode(response.data);
      if (response.statusCode == 200) {
        if (data["recordList"] != null) {
          return true;
        } else {
          return false;
        }
      } else {
        return false;
      }
    } catch (e) {
      print('Exception: .dart userRegister(): ${e.toString()}');
      return false;
    }
  }

  Future<List<ChatModel>?> chatInsert({required int receiverId}) async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}chats/chatInsert",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {"senderId": g.userModel!.id, "receiverId": receiverId},
      );
      final data = response.data;
      if (response.statusCode == 200) {
        if (data["recordList"] != null) {
          return List<ChatModel>.from(data['recordList'].map((account) => ChatModel.fromJson(account)).toList());
        } else {
          return null;
        }
      } else {
        return null;
      }
    } catch (e) {
      print('Exception: .dart chatInsert(): ${e.toString()}');
      return null;
    }
  }

  Future<List<ChatModel>?> getChats() async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}chats/chatGet",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {"userId": g.userModel!.id},
      );
      final data = response.data;
      if (response.statusCode == 200) {
        if (data["recordList"] != null) {
          return List<ChatModel>.from(data['recordList'].map((account) => ChatModel.fromJson(account)).toList());
        } else {
          return null;
        }
      } else {
        return null;
      }
    } catch (e) {
      print('Exception: .dart getChats(): ${e.toString()}');
      return null;
    }
  }

  Future<bool> userLogout() async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}users/userLogout",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {},
      );
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      print('Exception: .dart userLogout(): ${e.toString()}');
      return false;
    }
  }

  Future<List<ChatMessageModel>?> getChatMessageGet({required int chatId}) async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}chatMessages/chatMessageGet",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {"chatId": chatId},
      );
      final data = response.data;
      if (response.statusCode == 200) {
        if (data["recordList"] != null) {
          return List<ChatMessageModel>.from(data['recordList'].map((account) => ChatMessageModel.fromJson(account)).toList());
        } else {
          return null;
        }
      } else {
        return null;
      }
    } catch (e) {
      print('Exception: .dart getChatMessageGet(): ${e.toString()}');
      return null;
    }
  }

  Future<List<UserModel>?> getUsers() async {
    try {
      Response response;
      var dio = Dio(BaseOptions());
      response = await dio.post(
        "${g.apiBaseUrl}users/userGet",
        options: Options(contentType: "application/json", responseType: ResponseType.json, headers: await g.getApiHeaders()),
        data: {"userId": g.userModel!.id},
      );
      final data = response.data;
      if (response.statusCode == 200) {
        if (data["recordList"] != null) {
          return List<UserModel>.from(data['recordList'].map((account) => UserModel.fromJson(account)).toList());
        } else {
          return null;
        }
      } else {
        return null;
      }
    } catch (e) {
      print('Exception: .dart getUsers(): ${e.toString()}');
      return null;
    }
  }
}
