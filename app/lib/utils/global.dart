import 'dart:convert';
import 'package:socket_io_client/socket_io_client.dart' as IO;
import 'package:app/utils/apiHelper.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:app/models/userModel.dart';

UserModel? userModel;
SharedPreferences? prefs;
String apiBaseUrl = "http://localhost:8083/api/";
IO.Socket socket = IO.io('http://localhost:8083', {
  'transports': ['websocket'],
  'autoConnect': true,
});
String? ipaddress;
String? sessionToken;
ApiHelper apiHelelper = ApiHelper();

/////////////////////////////////

saveUser(UserModel u) async {
  try {
    prefs ??= await SharedPreferences.getInstance();
    await prefs!.setString('currentUser', json.encode(u.toJson()));
  } catch (e) {
    print("Exception - dart - _saveUser():$e");
  }
}

deleteUser() async {
  try {
    prefs ??= await SharedPreferences.getInstance();
    await prefs!.remove('currentUser');
    userModel = null;
  } catch (e) {
    print("Exception - dart - deleteUser():$e");
  }
}

bool isLoggedIn() {
  try {
    return (userModel != null && userModel!.id != null);
  } catch (e) {
    print("Exception - dart - isLoggedIn():$e");
    return false;
  }
}

Future getUser() async {
  try {
    prefs ??= await SharedPreferences.getInstance();
    if (prefs != null && prefs!.getString("currentUser") != null) {
      userModel = UserModel.fromJson(json.decode(prefs!.getString("currentUser")!));
    }
    print(userModel);
  } catch (e) {
    print("Exception - dart - getUser():$e");
  }
}

saveSessionToken(String st) async {
  try {
    prefs ??= await SharedPreferences.getInstance();
    await prefs!.setString('sessionToken', st);
  } catch (e) {
    print("Exception - dart - saveSessionToken():$e");
  }
}

Future getSessionToken() async {
  try {
    prefs ??= await SharedPreferences.getInstance();
    if (prefs != null && prefs!.getString("sessionToken") != null && prefs!.getString("sessionToken")!.isNotEmpty) {
      sessionToken = prefs!.getString("sessionToken");
    }
  } catch (e) {
    print("Exception - dart - getSessionToken():$e");
  }
}

Future<Map<String, String>> getApiHeaders() async {
  Map<String, String> apiHeader = <String, String>{};
  apiHeader.addAll({"Content-Type": "application/json"});
  apiHeader.addAll({"Accept": "application/json"});
  if (sessionToken != null) apiHeader.addAll({"Authorization": "Bearer $sessionToken"});

  var deviceData = {if (ipaddress != null) "ipAddress": ipaddress!};
  apiHeader.addAll({"deviceInfo": json.encode(deviceData)});
  return apiHeader;
}
