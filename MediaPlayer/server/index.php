<?php
/** server/index.php for Meteor Media Player.
 * @copyright: (C) 2017 Ross Metcalf in cooperation with Vancouver Film School. All Rights Reserved.
 * @author: Ross Metcalf {@link mailto:pg09ross@vfs.com}
 * @version: 1.0.0
 * @summary: Server file to handle requests. Template from Scott Henshaw.
 */
class Server {

	public function __construct() {
		$response = [];
		$action = $_POST["action"];
		switch( $action ) {
			// List server actions as cases.
			case "get_songs":
				$response = $this->do_get_songs( $_POST );
				break;

			default:
				$response["returnCode"] = "NOT_OK";
				break;
		}
		echo json_encode( $response );
	}

	// Begin server function definitions.
private function do_get_songs( $params ) {
  $fileArray = glob("*.{mp3,ogg}", GLOB_BRACE);
	$response = array(
    "song_count" => count($fileArray),
    "song_array" => $fileArray,
	);
  return $response;
  }

  /////// ^^^ Stuff for Media Player.  Below = examples. ///////////
	/*
	private function do_save_level( $params ) {
		$response = [];
		$fileName = $params["level_name"];
		$text = $params["level_data"];
		file_put_contents ($fileName.".json", $text);
		$response["successful"] = "true";
		return $response;
	}

	private function do_load_level( $params ) {
		$response = [];
		$fileName = $params["level_name"];
		$level = file_get_contents($fileName, true);
		$smtElse = json_decode($level);
		return $smtElse;
	}

	private function do_update_dropdown( $params ) {
		$response = [];
		$fileArray = glob("*.json");
		$response["level_count"] = count($fileArray);
		$response["level_array"] = $fileArray;
		return $response;
	} */
}
$server = new Server();
?>
