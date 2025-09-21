import 'package:app/utils/global.dart' as g;
import 'package:get/get.dart';
import 'package:get_ip_address/get_ip_address.dart';

class SplashController extends GetxController {
  @override
  void onInit() {
    super.onInit();
    init();
  }

  Future init() async {
    try {
      await g.getUser();
      await g.getSessionToken();
       var ipAddress = IpAddress(type: RequestType.json);
    dynamic data = await ipAddress.getIpAddress();
    if (data != null && data["ip"] != null && data["ip"].isNotEmpty) {
      g.ipaddress = data["ip"];
    }
    } catch (e) {
      print("Exception: init(): $e");
    }
  }
}
