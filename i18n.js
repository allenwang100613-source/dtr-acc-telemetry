import './version.js'
export const formatRelease=version=>'v'+version.replace('-beta',' Beta')
export const releaseLabel=formatRelease(globalThis.DTR_VERSION)
import {tracks} from './tracks.js'
export const languages=[['zh-CN','简体中文'],['en','English'],['es','Español'],['de','Deutsch'],['ja','日本語'],['ko','한국어']]
export let lang='zh-CN'
try{lang=localStorage.getItem('dtr-language')||lang}catch{}
if(!languages.some(l=>l[0]===lang))lang='zh-CN'
const catalog=`
较上一圈|vs. previous|vs. anterior|Zur Vorrunde|前周比|이전 랩 대비
较上一圈高于 100% 表示更快，低于 100% 表示更慢。|Above 100% is faster than the previous lap. Below 100% is slower.|Más de 100% indica que has sido más rápido que en la vuelta anterior. Menos de 100% indica que has sido más lento.|Über 100% bedeutet schneller als die Vorrunde, unter 100% langsamer.|100% を超えると前周より速く、100% 未満なら遅くなっています。|100%를 넘으면 이전 랩보다 빠르고 100% 미만이면 느립니다.
对比分以相邻的上一圈为 100%。本圈用时减少 2% 得 102%，增加 2% 得 98%。仅比较同场次、同车、同赛道、同干湿条件的连续有效圈。|The previous lap is 100%. A 2% shorter time scores 102%, a 2% longer time scores 98%. Only consecutive valid laps in the same session, car, track and dry or wet conditions are compared.|La vuelta anterior equivale al 100%. Un 2% menos de tiempo da un 102%, un 2% más da un 98%. Solo se comparan vueltas válidas consecutivas de la misma sesión, coche, pista y estado seco o mojado.|Die Vorrunde zählt als 100%. Bei 2% weniger Zeit sind es 102%, bei 2% mehr 98%. Nur aufeinanderfolgende gültige Runden derselben Sitzung mit gleichem Auto, gleicher Strecke und gleichen Trocken- oder Nassbedingungen zählen.|前周を 100% とします。タイムが 2% 短ければ 102%、2% 長ければ 98% です。同じセッション、車両、コース、路面条件（ドライまたはウェット）の連続した有効周のみ比較します。|이전 랩이 100%입니다. 시간이 2% 줄면 102%, 2% 늘면 98%입니다. 같은 세션, 차량, 트랙, 노면 상태(건조 또는 젖음)에서 연속된 유효 랩만 비교합니다.
自定义基准适用于此车、赛道和干湿条件下的三档评分。|Your custom reference applies to all three tiers for this car, track and dry or wet condition.|La referencia personal se aplica a los tres niveles para este coche, circuito y condición de seco o mojado.|Die eigene Referenz gilt für alle drei Stufen mit diesem Auto, dieser Strecke und diesen Trocken- oder Nassbedingungen.|この車両、コース、ドライまたはウェットの条件で、全 3 段階にカスタム基準を使います。|이 차량, 트랙, 노면 상태의 세 등급에 사용자 기준을 적용합니다.
AM 沿用原来的 GT3 参考时间。Pro 和超 Pro 采用 2026-05-06 的 Top 8 平均圈速表。|AM keeps its original GT3 reference. Pro and Super Pro use the Top 8 average lap chart dated 2026-05-06.|AM conserva la referencia GT3 original. Pro y Super Pro usan la tabla de medias de los 8 mejores del 2026-05-06.|AM behält die bisherige GT3-Referenz. Pro und Super Pro nutzen die Tabelle der Top-8-Durchschnittszeiten vom 2026-05-06.|AM は従来の GT3 基準を使用します。Pro とスーパー Pro は 2026-05-06 の上位 8 台の平均タイム表を使用します。|AM은 기존 GT3 기준을 유지합니다. Pro와 슈퍼 Pro는 2026-05-06 상위 8대 평균 랩 타임 표를 사용합니다.
100% 基准圈速（分:秒.毫秒）|100% reference lap (m:ss.sss)|Tiempo de referencia al 100% (m:ss.sss)|100% Referenzzeit (m:ss.sss)|100% 基準タイム（分:秒.ミリ秒）|100% 기준 랩 타임(분:초.밀리초)
自定义 100% 基准圈速|Custom 100% reference lap|Referencia personalizada al 100%|Eigene 100%-Referenzzeit|100% 基準タイムを設定|100% 기준 랩 타임 설정
AM 的满分目标保持为原基准的 104%，每慢 1% 扣 5 分。Pro 和超 Pro 的区间快端为 100 分，慢端为 95 分，区间外按相同斜率计算。档位分限于 0–100%，本次平均只计有效的档位分。|AM still targets 104% of the original reference and loses 5 points per 1% slower. Pro and Super Pro score 100 at the fast end and 95 at the slow end. The same rate applies beyond the range. Tier scores stay within 0–100%. Only valid tier scores count toward the average.|AM mantiene el objetivo del 104% de la referencia y pierde 5 puntos por cada 1% adicional. Pro y Super Pro dan 100 en el extremo rápido y 95 en el lento. La misma escala continúa fuera del rango. Solo las notas válidas del nivel, de 0 a 100%, cuentan para la media.|Bei AM bleibt das Ziel bei 104% der Referenz. Pro 1% mehr Zeit gehen 5 Punkte verloren. Bei Pro und Super Pro gibt es am schnellen Ende 100 und am langsamen 95 Punkte. Die Skala läuft außerhalb des Bereichs weiter. Nur gültige Stufenwerte von 0 bis 100% zählen zum Schnitt.|AM は従来の基準の 104% が満点で、1% 遅くなるごとに 5 点下がります。Pro とスーパー Pro は速い側が 100 点、遅い側が 95 点です。範囲外にも同じ比率を適用します。平均は 0～100% の有効な段階別スコアのみで計算します。|AM은 기존 기준의 104%가 만점이며 1% 느릴 때마다 5점씩 감점됩니다. Pro와 슈퍼 Pro는 구간의 빠른 쪽이 100점, 느린 쪽이 95점이며 구간 밖에도 같은 비율을 적용합니다. 평균에는 0~100%의 유효한 등급 점수만 반영됩니다.
更新指南|Update guide|Guía de actualización|Update-Anleitung|更新ガイド|업데이트 안내
返回下载|Back to downloads|Volver a descargas|Zurück zu Downloads|ダウンロードに戻る|다운로드로 돌아가기
建议先导出备份，再更新。确认数据完整后，再删除旧版程序文件夹。|Export a backup before updating. Check that all your data is there before deleting the old app folder.|Exporta una copia de seguridad antes de actualizar. Comprueba que estén todos tus datos antes de borrar la carpeta de la versión anterior.|Exportiere vor dem Update eine Sicherung. Lösche den alten Programmordner erst, wenn alle Daten vollständig sind.|更新前にバックアップを書き出してください。すべてのデータを確認してから旧版のアプリフォルダーを削除してください。|업데이트 전에 백업을 내보내세요. 모든 데이터가 있는지 확인한 뒤 이전 버전의 프로그램 폴더를 삭제하세요.
直接更新|Update on this PC|Actualizar en este equipo|Auf diesem PC aktualisieren|同じ PC で更新|이 PC에서 업데이트
推荐|Recommended|Recomendado|Empfohlen|おすすめ|권장
适用于同一台电脑、同一个 Windows 用户。|Use this method on the same PC with the same Windows user account.|Usa este método en el mismo equipo y con la misma cuenta de Windows.|Für denselben PC und dasselbe Windows-Benutzerkonto.|同じ PC で同じ Windows ユーザーを使う場合の手順です。|같은 PC에서 같은 Windows 사용자 계정을 사용할 때 적용됩니다.
关闭旧版 DTR，或者删除旧版 DTR 的解压文件夹。|Close the old version of DTR or delete the folder you extracted it to.|Cierra la versión anterior de DTR o elimina la carpeta donde la descomprimiste.|Schließe die alte Version von DTR oder lösche den Ordner, in den du sie entpackt hast.|旧版の DTR を終了するか、旧版の ZIP を展開したフォルダーを削除します。|이전 버전의 DTR을 종료하거나 이전 버전의 압축을 푼 폴더를 삭제하세요.
下载新版 ZIP，全部解压到新文件夹。|Download the new ZIP and extract all files to a new folder.|Descarga el nuevo ZIP y extrae todos los archivos en una carpeta nueva.|Lade die neue ZIP-Datei herunter und entpacke alle Dateien in einen neuen Ordner.|新版の ZIP をダウンロードし、新しいフォルダーにすべて展開します。|새 ZIP 파일을 다운로드하고 새 폴더에 모두 압축 해제하세요.
打开新版 DTR.exe。|Open DTR.exe in the new folder.|Abre DTR.exe en la carpeta nueva.|Öffne DTR.exe im neuen Ordner.|新しいフォルダーの DTR.exe を開きます。|새 폴더에서 DTR.exe를 여세요.
点击「圈速记录」，检查之前的数据。|Open Lap history and check your previous laps.|Abre Historial y comprueba tus vueltas anteriores.|Öffne den Verlauf und prüfe deine bisherigen Runden.|「ラップ履歴」を開き、以前の記録を確認します。|‘랩 기록’을 열고 이전 기록을 확인하세요.
存档保存在|Your data is stored in|Tus datos se guardan en|Deine Daten liegen in|保存先は|저장 위치는
，请勿删除这个文件夹。|. Do not delete this folder.|. No borres esta carpeta.|. Lösche diesen Ordner nicht.| です。このフォルダーを削除しないでください。|입니다. 이 폴더를 삭제하지 마세요.
手动迁移|Transfer manually|Transferencia manual|Manuelle Übertragung|手動で移行|수동으로 이동
换电脑也适用|Also works on a new PC|También para cambiar de equipo|Auch für einen neuen PC|別の PC にも対応|다른 PC로 옮길 때도 사용 가능
旧版 APP|In the old app|En la versión anterior|In der alten App|旧版のアプリで|이전 앱에서
新版 APP|In the new app|En la nueva versión|In der neuen App|新版のアプリで|새 앱에서
点击「圈速记录」。|Open Lap history.|Abre Historial.|Öffne den Verlauf.|「ラップ履歴」を開きます。|‘랩 기록’을 여세요.
点击「管理数据」。|Click Manage data.|Pulsa Gestionar datos.|Klicke auf „Daten verwalten“.|「データ管理」を選びます。|‘데이터 관리’를 누르세요.
选择「全部记录」，勾选「全选」。|Choose All saved laps and check Select all.|Elige Todas las vueltas y marca Seleccionar todo.|Wähle „Alle Runden“ und aktiviere „Alle auswählen“.|「すべての記録」を選び、「すべて選択」にチェックを入れます。|‘저장된 모든 랩’을 선택하고 ‘전체 선택’을 체크하세요.
点击「导出所选」，保存 .dtr 文件。|Click Export selected and save the .dtr file.|Pulsa Exportar selección y guarda el archivo .dtr.|Klicke auf „Auswahl exportieren“ und speichere die .dtr-Datei.|「選択を書き出す」を選び、.dtr ファイルを保存します。|‘선택 내보내기’를 누르고 .dtr 파일을 저장하세요.
点击「导入数据」。|Click Import.|Pulsa Importar.|Klicke auf „Importieren“.|「読み込み」を選びます。|‘가져오기’를 누르세요.
选择刚才导出的 .dtr 文件。|Select the .dtr file you just exported.|Selecciona el archivo .dtr que acabas de exportar.|Wähle die soeben exportierte .dtr-Datei aus.|先ほど書き出した .dtr ファイルを選びます。|방금 내보낸 .dtr 파일을 선택하세요.
等待导入完成。|Wait for the import to finish.|Espera a que termine la importación.|Warte, bis der Import abgeschlossen ist.|読み込みが終わるまで待ちます。|가져오기가 완료될 때까지 기다리세요.
圈速、遥测和调校笔记都会一起迁移。|Lap times, telemetry and setup notes transfer together.|Se transfieren los tiempos de vuelta, la telemetría y las notas de reglaje.|Rundenzeiten, Telemetrie und Setup-Notizen werden zusammen übertragen.|ラップタイム、テレメトリー、セットアップのメモがまとめて移行されます。|랩 타임, 텔레메트리, 세팅 메모가 함께 이동됩니다.
下载说明|Downloads|Descargas|Downloads|ダウンロード|다운로드
下载 Windows 版|Download for Windows|Descargar para Windows|Für Windows herunterladen|Windows 版をダウンロード|Windows용 다운로드
完整免安装版，包含 ACC 实时采集与圈速分析。|Portable app with live ACC telemetry and lap analysis. No installation needed.|Aplicación portátil con telemetría de ACC en directo y análisis de vueltas. No requiere instalación.|Portable App mit ACC-Livetelemetrie und Rundenanalyse. Keine Installation erforderlich.|ACC のリアルタイム計測とラップ分析に対応したインストール不要の完全版です。|설치 없이 ACC 실시간 데이터 수집과 랩 분석을 모두 사용할 수 있습니다.
本测试版尚未数字签名。若浏览器或 Windows 拦截，请停止下载或运行，保留安全保护。|This beta is unsigned. If your browser or Windows blocks it, stop the download or launch and leave protections on.|Esta beta no tiene firma digital. Si el navegador o Windows la bloquea, no continúes con la descarga ni la ejecución. Mantén las protecciones activadas.|Diese Beta ist nicht digital signiert. Wenn der Browser oder Windows sie blockiert, brich den Download oder Start ab und lass die Schutzfunktionen aktiviert.|このベータ版にはデジタル署名がありません。ブラウザーや Windows にブロックされたら、ダウンロードや実行を中止し、保護機能は有効のままにしてください。|이 베타 버전에는 디지털 서명이 없습니다. 브라우저나 Windows에서 차단하면 다운로드 또는 실행을 중지하고 보호 기능을 유지하세요.
先关闭旧版，全部解压到新文件夹，再打开 DTR.exe。需要 WebView2 运行时。|Close the old version, extract all files to a new folder and open DTR.exe. Requires WebView2 Runtime.|Cierra la versión anterior, extrae todos los archivos en una carpeta nueva y abre DTR.exe. Requiere WebView2 Runtime.|Schließe die alte Version, entpacke alle Dateien in einen neuen Ordner und öffne DTR.exe. WebView2 Runtime ist erforderlich.|旧版を終了し、新しいフォルダーにすべて展開して DTR.exe を開きます。WebView2 ランタイムが必要です。|기존 버전을 종료하고 새 폴더에 모든 파일을 압축 해제한 뒤 DTR.exe를 여세요. WebView2 런타임이 필요합니다.
仅供离线复盘|Offline review only|Solo análisis sin conexión|Nur für die Offline-Analyse|オフライン分析専用|오프라인 분석 전용
实时采集需要 Windows 版 DTR.exe。|Live telemetry requires DTR.exe for Windows.|La telemetría en directo requiere DTR.exe para Windows.|Für die Live-Telemetrie ist DTR.exe für Windows erforderlich.|リアルタイム計測には Windows 版 DTR.exe が必要です。|실시간 측정에는 Windows용 DTR.exe가 필요합니다.
用 Windows 版 DTR.exe 采集。跑完后在「圈速记录」里选择「管理数据」，导出 .dtr 文件，再到这里导入。|Record with DTR.exe on Windows. In Lap history, open Manage data and export a .dtr file, then import it here.|Graba con DTR.exe en Windows. En Historial, abre Gestionar datos, exporta un archivo .dtr e impórtalo aquí.|Zeichne mit DTR.exe unter Windows auf. Öffne im Rundenverlauf die Datenverwaltung, exportiere eine .dtr-Datei und importiere sie hier.|Windows の DTR.exe で記録します。ラップ履歴のデータ管理で .dtr ファイルを書き出し、ここで読み込みます。|Windows에서 DTR.exe로 기록하세요. 랩 기록의 데이터 관리에서 .dtr 파일을 내보낸 후 여기에서 가져오세요.
导入 .dtr、单圈 JSON 或模板 CSV，查看圈速、踏板和换挡时机。|Import a .dtr file, a single-lap JSON or a CSV from the template to review lap times, pedal inputs and shifts.|Importa un archivo .dtr, JSON de una vuelta o CSV de plantilla para analizar tiempos, pedales y cambios.|Importiere eine .dtr-Datei, eine JSON-Runde oder eine CSV nach Vorlage, um Rundenzeiten, Pedale und Schaltpunkte zu prüfen.|.dtr、1 周分の JSON、テンプレート形式の CSV を読み込んで、ラップタイムやペダル操作、シフトタイミングを確認できます。|.dtr, 한 랩 JSON 또는 서식에 맞는 CSV를 가져와 랩 타임, 페달 입력 및 변속 시점을 확인하세요.
车型|Car|Coche|Fahrzeug|車種|차량
仅记录圈速|Time only|Solo tiempo|Nur Rundenzeit|タイムのみ|기록만 저장
遥测不完整，不参与评分。|Incomplete telemetry. Excluded from scores.|Telemetría incompleta. Sin puntuación.|Unvollständige Telemetrie. Ohne Wertung.|テレメトリーが不完全なため、採点対象外です。|텔레메트리가 불완전하여 채점에서 제외됩니다.
等待过线计时|Waiting for lap time|Esperando tiempo de vuelta|Warte auf Rundenzeit|ラップタイム待ち|랩 타임 대기 중
缺少完整计时|Lap time unavailable|Tiempo no disponible|Rundenzeit fehlt|ラップタイムなし|랩 타임 없음
已完成圈数|Laps completed|Vueltas completadas|Gefahrene Runden|完了周回数|완주 랩 수
上一圈用时|Last lap time|Última vuelta|Letzte Rundenzeit|前周のタイム|직전 랩 타임
本次记录|Recorded this session|Registradas en esta sesión|In dieser Sitzung erfasst|このセッションの記録|이번 세션의 기록
ACC 读取权限不足|ACC access denied|Sin acceso a ACC|Kein Zugriff auf ACC|ACC の読み取り権限なし|ACC 읽기 권한 없음
实时遥测请运行 DTR.exe。这里可以导入并分析存档。|Run DTR.exe for live data. Import saved laps here for review.|Abre DTR.exe para ver telemetría en vivo. Aquí puedes importar y analizar vueltas.|Starte DTR.exe für Live-Daten. Hier kannst du Runden importieren und vergleichen.|ライブ計測には DTR.exe を起動します。ここでは保存データを読み込んで分析できます。|실시간 측정은 DTR.exe를 실행하세요. 여기서는 기록을 불러와 분석할 수 있습니다.
点「连接本机」恢复采集。|Select Connect locally to resume.|Pulsa Conectar al PC para continuar.|Zum Fortfahren lokal verbinden.|「この PC に接続」で再開します。|이 PC에 연결을 눌러 재개하세요.
请保持 DTR 运行。程序会自动重试。|Leave DTR open. It will retry automatically.|Deja DTR abierto. Reintentará la conexión.|Lass DTR geöffnet. Die Verbindung wird erneut versucht.|DTR を開いたままにしてください。自動で再接続します。|DTR을 열어 두세요. 자동으로 다시 연결합니다.
请在同一 Windows 用户下以普通权限运行 ACC 和 DTR。|Run ACC and DTR as the same standard Windows user.|Usa la misma cuenta estándar de Windows para ACC y DTR.|Öffne ACC und DTR als derselbe Windows-Standardbenutzer.|ACC と DTR は同じ Windows ユーザーの通常権限で起動してください。|같은 Windows 사용자로 ACC와 DTR을 일반 권한으로 실행하세요.
通过起点后跑完一圈，DTR 会自动保存。|Cross the start line and complete a lap to save it automatically.|Cruza la meta y completa una vuelta para guardarla automáticamente.|Überquere die Startlinie und fahre eine ganze Runde. DTR speichert sie automatisch.|スタートライン通過後、1 周すると自動保存されます。|출발선을 통과한 뒤 한 바퀴를 완주하면 자동 저장됩니다.
请在 ACC 中继续驾驶。|Resume driving in ACC.|Reanuda la conducción en ACC.|Fahre in ACC weiter.|ACC で走行を再開してください。|ACC에서 주행을 재개하세요.
退出游戏回放，进入驾驶座。|Leave replay mode and enter the cockpit.|Sal de la repetición y entra en el coche.|Beende die Wiedergabe und wechsle ins Cockpit.|リプレイを終了し、運転席に移動してください。|리플레이를 종료하고 운전석에 들어가세요.
ACC 数据没有更新，正在重新连接。|ACC data stopped updating. Reconnecting…|ACC dejó de enviar datos. Reconectando…|Keine neuen ACC-Daten. Verbindung wird erneut aufgebaut…|ACC データが停止しました。再接続中…|ACC 데이터가 멈춰 다시 연결 중입니다.
进入 ACC 练习模式，点击 DRIVE。无需跑完一圈即可检查踏板。|Start a practice session in ACC and select DRIVE. You can check your pedals right away.|Entra en una práctica de ACC y pulsa DRIVE. Ya puedes comprobar los pedales.|Starte ein Training in ACC und wähle DRIVE. Du kannst die Pedale sofort prüfen.|ACC の練習モードで DRIVE を選びます。すぐにペダル入力を確認できます。|ACC 연습 모드에서 DRIVE를 선택하세요. 페달을 바로 확인할 수 있습니다.
打开本机仪表|Open local dash|Abrir panel local|Lokales Dashboard öffnen|ローカル画面を開く|로컬 대시보드 열기
若本机仪表拒绝连接，请先启动 Windows 版 DTR.exe。|If the connection is refused, start DTR.exe on Windows first.|Si se rechaza la conexión, inicia DTR.exe en Windows.|Bei abgelehnter Verbindung zuerst DTR.exe unter Windows starten.|接続が拒否された場合、Windows で DTR.exe を起動してください。|연결이 거부되면 Windows에서 DTR.exe를 먼저 실행하세요.
本机采集端未响应|Local recorder unavailable|Grabador local sin respuesta|Lokaler Rekorder antwortet nicht|ローカル記録アプリが応答しません|로컬 기록기 응답 없음
采集请求失败|Recorder request failed|Error de solicitud al grabador|Anfrage fehlgeschlagen|記録リクエスト失敗|기록 요청 실패
采集数据格式错误|Unexpected recorder format|Formato de datos incorrecto|Unerwartetes Datenformat|データ形式エラー|잘못된 데이터 형식
遥测处理异常|Telemetry processing failed|Error al procesar la telemetría|Fehler bei der Datenverarbeitung|テレメトリー処理エラー|텔레메트리 처리 오류
采集请求超时|Recorder timed out|Tiempo de espera agotado|Zeitüberschreitung|記録タイムアウト|기록 응답 시간 초과
CSV 模板|CSV template|Plantilla CSV|CSV-Vorlage|CSV テンプレート|CSV 서식
点「导入数据」，选择或拖入 DTR 存档、单圈 JSON 或模板 CSV。可多选。|Select Import and choose or drop one or more DTR, single-lap JSON or template CSV files.|Elige Importar y selecciona o arrastra archivos DTR, JSON de una vuelta o CSV de plantilla.|Wähle Importieren und öffne eine oder mehrere DTR-, JSON- oder CSV-Dateien im Vorlagenformat.|「読み込み」で DTR、1 周分の JSON、テンプレート形式の CSV を選択またはドロップします。複数選択可能です。|가져오기에서 DTR, 랩 JSON 또는 서식에 맞는 CSV 파일을 선택하거나 끌어 놓으세요. 여러 개도 가능합니다.
导入或跑完一圈后，就能在这里选择要导出或删除的记录。|Import or finish a lap to select it here for export or deletion.|Importa o completa una vuelta para exportarla o eliminarla aquí.|Importiere oder fahre eine Runde, um sie hier zu exportieren oder zu löschen.|読み込みまたは走行後、ここで書き出す記録や削除する記録を選べます。|랩을 불러오거나 완주하면 여기서 내보내거나 삭제할 수 있습니다.
解压后打开 DTR-Offline.html 即可复盘。压缩包不含 Windows 采集程序。|Extract and open DTR-Offline.html for review. The Windows recorder is separate.|Extrae y abre DTR-Offline.html para analizar vueltas. El grabador de Windows va aparte.|DTR-Offline.html zum Analysieren entpacken und öffnen. Der Windows-Rekorder ist separat.|解凍し DTR-Offline.html を開くと分析できます。Windows 記録アプリは別です。|압축을 풀고 DTR-Offline.html을 열어 분석하세요. Windows 기록기는 별도입니다.
圈速分析|Lap analysis|Análisis|Rundenanalyse|ラップ分析|랩 분석
实时遥测|Live|En vivo|Live|ライブ計測|실시간
圈速记录|Lap history|Historial|Verlauf|ラップ履歴|랩 기록
调校分析|Setup|Ajustes|Setup|セット分析|세팅 분석
赛车库|Cars|Coches|Fahrzeuge|車両|차고
赛道库|Tracks|Circuitos|Strecken|コース|트랙
主导航|Navigation|Navegación|Navigation|メニュー|메뉴
驾驶建议|Driving tips|Consejos|Fahrtipps|改善ポイント|주행 팁
演示模式|Demo|Demo|Demo|デモ|데모
桌面版|Desktop|Escritorio|Desktop|デスクトップ|데스크톱
网页版|Web|Web|Web|ウェブ|웹
导入数据|Import|Importar|Importieren|読み込み|가져오기
导入圈速|Import laps|Importar vueltas|Runden laden|ラップを読み込む|랩 가져오기
连接 ACC|Connect ACC|Conectar ACC|ACC verbinden|ACC 接続|ACC 연결
已连接|Connected|Conectado|Verbunden|接続済み|연결됨
连接本机|Connect locally|Conectar al PC|Lokal verbinden|この PC に接続|이 PC에 연결
断开连接|Disconnect|Desconectar|Trennen|切断|연결 해제
本圈评分|Lap score|Puntuación|Rundenwert|評価|랩 점수
本次平均|Session avg.|Media|Ø Sitzung|平均|평균
超 Pro|Super Pro|Super Pro|Super Pro|スーパー Pro|슈퍼 Pro
分析圈|Lap|Vuelta|Runde|対象|현재 랩
参考圈|Reference|Referencia|Referenz|基準|기준 랩
选择参考圈|Pick reference|Elegir referencia|Referenz wählen|比較ラップを選択|기준 랩 선택
选择分析圈|Choose lap|Elegir vuelta|Runde wählen|対象ラップを選択|분석 랩 선택
交换两圈|Swap laps|Invertir|Tauschen|ラップ入替|랩 맞바꾸기
圈速差|Delta|Diferencia|Differenz|タイム差|랩 차이
赛道地图|Track map|Mapa del circuito|Streckenkarte|コースマップ|트랙 지도
地图模式|Map mode|Modo de mapa|Kartenmodus|マップ表示|지도 모드
退出放大|Exit zoom|Salir|Verkleinern|元に戻す|확대 종료
放大赛道地图|Expand map|Ampliar mapa|Vollbildkarte|マップを拡大|지도 확대
缩小地图|Zoom out|Alejar|Verkleinern|縮小|축소
放大地图|Zoom in|Acercar|Vergrößern|拡大|확대
重置地图|Reset zoom|Restablecer|Zurücksetzen|リセット|초기화
交互赛道图，点选弯道查看建议|Select a corner for guidance|Selecciona una curva|Kurve für Tipps wählen|コーナーを選んで詳細を表示|코너를 선택해 조언 보기
车速|Speed|Velocidad|Tempo|速度|속도
踏板输入|Pedals|Pedales|Pedale|ペダル|페달
走线对比|Lines|Trazadas|Linien|走行ライン|주행 라인
更快|Faster|Más rápido|Schneller|速い|빠름
持平|Even|Igual|Gleich|同等|동일
略慢|Slight loss|Algo lento|Etwas langsamer|やや遅い|약간 느림
更慢|Slower|Más lento|Langsamer|遅い|느림
加速|Power|Aceleración|Gas|加速|가속
制动|Braking|Frenada|Bremsen|制動|제동
其他|Other|Otro|Sonstiges|その他|기타
全部弯道|All corners|Todas las curvas|Alle Kurven|全コーナー|모든 코너
暂未检测到稳定的弯道。|No clear corners detected.|No se detectaron curvas claras.|Keine klaren Kurven erkannt.|コーナーを検出できません。|코너를 감지하지 못했습니다.
再跑一圈，解锁弯道对比|Complete a second lap for feedback|Completa otra vuelta para comparar|Zweite Runde für Vergleich fahren|もう1周して比較|한 랩 더 달려 비교하세요
可在下方直接查看遥测曲线。|View traces below.|Consulta los gráficos.|Siehe Kurven unten.|下のグラフを確認してください。|아래 그래프를 확인하세요.
需要同车、同赛道、同干湿条件的有效参考圈。|Use a valid lap in the same car, track and conditions.|Usa una vuelta válida con el mismo coche, circuito y clima.|Gültige Runde mit gleichem Auto, gleicher Strecke und Witterung nötig.|同じ車両・コース・路面条件の有効ラップが必要です。|같은 차량, 트랙 및 노면의 유효 랩이 필요합니다.
遥测对比|Telemetry|Telemetría|Telemetrie|テレメトリー|텔레메트리
整圈|Full lap|Vuelta|Ganze Runde|全周|전체 랩
局部|Section|Tramo|Abschnitt|区間|구간
自定义曲线|Channels|Canales|Kanäle|表示チャンネル|채널 설정
放大曲线|Expand graph|Ampliar gráfico|Diagramm vergrößern|グラフを拡大|그래프 확대
转向|Steering|Dirección|Lenkung|ステア|조향
转速|RPM|Motor|Drehzahl|回転数|회전수
挡位|Gear|Marcha|Gang|ギア|기어
刹车|Brake|Freno|Bremse|ブレーキ|브레이크
油门|Throttle|Acelerador|Gas|アクセル|스로틀
离合|Clutch|Embrague|Kupplung|クラッチ|클러치
回到起点|Restart|Reiniciar|Zum Start|最初へ|처음으로
播放遥测回放|Play lap|Reproducir|Abspielen|再生|재생
暂停回放|Pause|Pausar|Pause|一時停止|일시 정지
回放进度|Playback position|Posición|Position|再生位置|재생 위치
回放速度|Playback speed|Velocidad de reproducción|Wiedergabe|再生速度|재생 속도
导出|Export|Exportar|Exportieren|書き出し|내보내기
导出分析圈|Export lap|Exportar vuelta|Runde exportieren|ラップ書き出し|랩 내보내기
完整 JSON|Full JSON|JSON completo|JSON komplett|完全な JSON|전체 JSON
换挡分析|Shifts|Cambios de marcha|Schaltanalyse|シフト分析|변속 분석
换挡类型|Shift type|Tipo de cambio|Schaltart|シフト種類|변속 유형
全部换挡|All shifts|Todos|Alle|すべて|전체 변속
升挡|Upshift|Subir marcha|Hochschalten|シフトアップ|업시프트
降挡|Downshift|Bajar marcha|Runterschalten|シフトダウン|다운시프트
换挡时机|Timing|Momento|Zeitpunkt|タイミング|시점
位置|Location|Ubicación|Position|位置|위치
距参考点|Offset|Distancia|Abstand|距離差|거리 차이
时间差|Time gap|Diferencia|Zeitabstand|時間差|시간 차이
换挡前|Before|Antes|Vorher|変更前|변속 전
换挡后|After|Después|Danach|変更後|변속 후
快速反向换挡|Quick reversal|Cambio inverso|Schneller Wechsel|すぐ逆シフト|빠른 역변속
单圈记录|Single lap|Una vuelta|Einzelrunde|単独|단일 랩
仅参考圈|Ref. only|Solo ref.|Nur Referenz|基準のみ|기준만
仅本圈|Lap only|Solo esta|Nur diese|対象のみ|현재 랩만
接近|Similar|Similar|Ähnlich|同等|비슷함
偏晚|Late|Tarde|Spät|遅め|늦음
偏早|Early|Pronto|Früh|早め|빠름
收起|Collapse|Contraer|Einklappen|折りたたむ|접기
展开全部|Show all|Ver todo|Alle anzeigen|すべて表示|모두 보기
数据中没有可识别的挡位变化。|No shifts found.|Sin cambios detectados.|Keine Schaltvorgänge erkannt.|シフトデータなし。|변속 데이터가 없습니다.
红色为分析圈，蓝色为参考圈。同挡位变化在前后 170 m 内配对，时间按本圈通过两处换挡点的间隔计算。点选可回放。|Red is your lap, blue the reference. Equal shifts within 170 m are paired. Time is measured between both points on your lap. Select to replay.|Rojo para tu vuelta, azul para la referencia. Se emparejan cambios iguales a menos de 170 m. El tiempo se mide entre ambos puntos en tu vuelta. Pulsa para revisar.|Rot zeigt deine Runde, Blau die Referenz. Gleiche Gangwechsel bis 170 m Abstand werden verglichen. Zeit zwischen beiden Punkten auf deiner Runde. Zum Abspielen auswählen.|赤は対象、青は基準。前後170 m内の同じシフトを比較し、対象ラップ上で2点間の時間を計測。選択して再生。|빨강은 현재 랩, 파랑은 기준 랩입니다. 170 m 이내의 같은 변속을 짝지어 현재 랩의 두 지점 사이 시간을 계산합니다. 눌러 재생하세요.
驾驶数据|Driving metrics|Datos de conducción|Fahrdaten|走行データ|주행 지표
评分规则|Scoring|Puntuación|Wertung|採点基準|채점 기준
最高车速|Top speed|Vel. máxima|Höchsttempo|最高速度|최고 속도
全油门占比|Full throttle|A fondo|Vollgas|全開率|풀 스로틀
滑行时间|Coasting|Inercia|Rollzeit|惰走時間|타력 주행
带刹转向|Trail braking|Freno en curva|Bremsen in Kurven|トレイルブレーキ|트레일 브레이킹
介入|active|activo|aktiv|作動|개입
当前圈无效，仅供分析，不参与评分或最快圈计算。|Invalid lap. Excluded from scoring and best laps.|Vuelta inválida. No puntúa ni cuenta como mejor vuelta.|Ungültige Runde. Ohne Wertung oder Bestzeit.|無効ラップは採点とベストから除外されます。|무효 랩은 채점 및 최고 기록에서 제외됩니다.
使用说明|Help|Ayuda|Hilfe|使い方|도움말
关闭|Close|Cerrar|Schließen|閉じる|닫기
应用|Apply|Aplicar|Anwenden|適用|적용
保存|Save|Guardar|Speichern|保存|저장
恢复默认|Reset|Restablecer|Zurücksetzen|初期化|기본값 복원
取消|Cancel|Cancelar|Abbrechen|キャンセル|취소
全部|All|Todos|Alle|すべて|전체
放大|Enlarge|Ampliar|Vergrößern|拡大|확대

第 # 圈|Lap #|Vuelta #|Runde #|# 周目|#랩
参考|Ref.|Ref.|Ref.|基準|기준
弯道|Corner|Curva|Kurve|コーナー|코너
圈速评分|Lap scoring|Puntuación|Rundenwertung|ラップ採点|랩 점수
湿地|Wet|Mojado|Nass|ウェット|젖은 노면
干地|Dry|Seco|Trocken|ドライ|마른 노면
目标圈速|Target time|Tiempo objetivo|Zielzeit|目標タイム|목표 기록
自定义基准|Custom benchmark|Base propia|Eigene Referenz|カスタム基準|사용자 기준
干地基准|Dry benchmark|Base en seco|Trockenreferenz|ドライ基準|건조 기준
设置同条件基准|Set a matching benchmark|Fijar una base comparable|Passende Referenz setzen|同じ条件で基準を設定|같은 조건의 기준 설정
GT3 干地基准取自|Dry GT3 times from|Tiempos GT3 en seco de|GT3-Trockenzeiten von|GT3 ドライ基準の出典|GT3 건조 기준 출처
的 ACC GT3 Hot Lap 参考表，取到 0.1 秒。不同车型、油量和赛道条件会影响速度。|· ACC GT3 Hot Lap, rounded to 0.1 s. Car, fuel and track conditions affect pace.|· ACC GT3 Hot Lap, redondeado a 0,1 s. Influyen el coche, el combustible y la pista.|· ACC GT3 Hot Lap, auf 0,1 s gerundet. Auto, Sprit und Strecke beeinflussen das Tempo.|· ACC GT3 Hot Lap を 0.1 秒単位に丸めています。車種、燃料、路面で変わります。|· ACC GT3 Hot Lap을 0.1초 단위로 반올림했습니다. 차량, 연료, 노면에 따라 달라집니다.
这组车型、赛道或天气没有内置基准。请填入同条件快速有效圈的时间，再开始评分。|No preset for this combination. Enter a quick valid lap in matching conditions.|Sin base para esta combinación. Introduce una vuelta rápida válida en las mismas condiciones.|Keine Vorgabe für diese Kombination. Eine schnelle gültige Runde unter gleichen Bedingungen eingeben.|この組合せには同じ条件の速い有効ラップを入力してください。|이 조합은 같은 조건에서 기록한 빠른 유효 랩을 입력하세요.
目标时间（分:秒.毫秒）|target (m:ss.sss)|objetivo (m:ss.sss)|Ziel (m:ss.sss)|目標 (分:秒.ミリ秒)|목표 (분:초.밀리초)
如何计算|How scoring works|Cómo se calcula|Berechnung|計算方法|계산 방법
练习评分只衡量圈速。无效圈不计分，走线与操作单独分析。三档由本站定义，不代表官方车手评级。|DTR practice tiers measure pace only. Invalid laps are excluded. Lines and inputs are reviewed separately. These tiers are unofficial.|Los niveles de práctica de DTR solo miden el ritmo en vueltas válidas. La trazada y los controles se analizan aparte. Son orientativos.|Die inoffiziellen DTR-Stufen werten nur die Zeit gültiger Runden. Linie und Eingaben werden separat analysiert.|DTR 独自の練習評価です。有効周のタイムのみ採点し、ラインと操作は別に分析します。|DTR 자체 연습 등급입니다. 유효 랩 시간만 채점하고 라인과 조작은 따로 분석합니다.
查看每圈得分|See lap scores|Ver puntuaciones|Wertungen zeigen|各周の点数|랩별 점수
请输入可用圈速，例如|Enter a lap time, e.g.|Introduce un tiempo, p. ej.|Zeit eingeben, z. B.|タイムの入力例|기록 입력 예
请输入有效圈速，例如|Enter a lap time, e.g.|Introduce un tiempo, p. ej.|Zeit eingeben, z. B.|タイムの入力例|기록 입력 예
已保存该车型和赛道的评分基准|Benchmark saved|Referencia guardada|Referenz gespeichert|基準を保存しました|기준 저장됨
单圈|Single lap|Una vuelta|Einzelrunde|単独ラップ|단일 랩
两圈走线 · 同比例|Racing lines · same scale|Trazadas a la misma escala|Linien im selben Maßstab|走行ライン · 同縮尺|주행 라인 · 동일 축척
数据|Metric|Dato|Messwert|項目|항목
刹车点|Brake point|Punto de frenada|Bremspunkt|制動開始|제동 지점
制动峰值|Peak brake|Freno máximo|Max. Bremse|最大ブレーキ|최대 제동
转向峰值|Peak steering|Giro máximo|Max. Lenkung|最大操舵|최대 조향
最低车速|Min speed|Vel. mínima|Min. Tempo|最低速度|최저 속도
给油点|Throttle point|Inicio del gas|Gaspunkt|加速開始|가속 지점
方向修正|Corrections|Correcciones|Korrekturen|修正舵|조향 수정
入弯滑行|Entry coast|Inercia de entrada|Rollen am Eingang|進入時の惰走|진입 타력 주행
区间时间差包含相邻直道，不能全部归因于某个操作。建议适用于游戏练习，请先核对轮胎、天气及交通。|Section deltas include adjacent straights. Check tyres, weather and traffic before testing a change in ACC.|El tramo incluye las rectas próximas. Revisa neumáticos, clima y tráfico antes de probar cambios en ACC.|Der Abschnitt enthält die angrenzenden Geraden. Vor einem Test in ACC Reifen, Wetter und Verkehr prüfen.|隣接する直線も含みます。ACC で試す前にタイヤ、天候、混雑を確認してください。|인접 직선도 포함됩니다. ACC에서 시험하기 전에 타이어, 날씨, 트래픽을 확인하세요.
查看弯道曲线|View corner traces|Ver curvas de datos|Kurvendaten ansehen|波形を見る|코너 그래프 보기
导入|Import|Importar|Importieren|取込|가져오기
导出本次成绩|Export results|Exportar resultados|Ergebnisse exportieren|結果を出力|결과 내보내기
选择场次|Select session|Elegir sesión|Sitzung wählen|セッション選択|세션 선택
演示练习|Demo session|Sesión de muestra|Demo-Sitzung|デモ走行|데모 주행
查看评分规则|Scoring rules|Reglas|Wertungsregeln|評価基準|채점 기준
有效圈数|Valid laps|Vueltas válidas|Gültige Runden|有効ラップ|유효 랩
最快圈|Best lap|Mejor vuelta|Beste Runde|ベストラップ|최고 랩
理论最快圈|Theoretical best|Mejor teórica|Theoretisches Bestes|理論ベスト|이론상 최고
本档满分目标|100% target|Objetivo 100%|100%-Ziel|満点目標|만점 목표
此组合没有默认评分基准。|No preset benchmark.|Sin base predeterminada.|Keine Referenz vorhanden.|基準なし。|기본 기준 없음.
设置目标圈速|Set target time|Fijar objetivo|Zielzeit wählen|目標を設定|목표 설정
圈次|Lap|Vuelta|Runde|周回|랩
圈速|Lap time|Tiempo|Rundenzeit|タイム|랩 타임
与最快圈差距|Gap to best|Dif. al mejor|Zum Bestwert|ベスト差|최고 기록과 차이
评分|Score|Nota|Punkte|スコア|점수
操作|Actions|Acciones|Aktionen|操作|작업
无效|Invalid|Inválida|Ungültig|無効|무효
分析|Analyze|Analizar|Analyse|分析|분석
导出该圈|Export lap|Exportar vuelta|Runde exportieren|ラップ出力|랩 내보내기
删除此圈|Delete lap|Eliminar vuelta|Runde löschen|ラップ削除|랩 삭제
有效圈圈速标准差|Valid lap standard deviation|Desviación típica|Standardabweichung|有効周の標準偏差|유효 랩 표준편차
，数值越低越稳定。平均分包含|. Lower is more consistent. Rated laps counted|. Menos indica mayor constancia. Vueltas puntuadas|. Niedriger bedeutet konstanter. Gewertete Runden|。小さいほど安定。採点済み|. 낮을수록 일정합니다. 채점 랩
个有效评分。理论最快圈由本次各扇区的最佳时间相加得出。分段来自遥测采样，≈ 表示估算圈速。|. Theoretical best sums the fastest sectors in this session. Sectors use telemetry samples. ≈ means estimated.|. La mejor teórica suma los mejores sectores de la sesión según la telemetría. ≈ indica estimación.|. Die theoretische Bestzeit addiert die besten Sektoren der Sitzung anhand der Telemetrie. ≈ bedeutet geschätzt.|周。理論ベストは各セクターの最速タイムの合計です。区間はサンプルから算出。≈ は推定値です。|개. 이론상 최고 기록은 세션 내 각 섹터 최고 기록의 합입니다. 섹터는 샘플 기준이며 ≈는 추정값입니다.
评分设置|Score settings|Ajustar puntuación|Wertung anpassen|評価設定|점수 설정
次|×|×|×|回|회
刹车过早|Braked early|Frenada temprana|Zu früh gebremst|制動が早い|이른 제동
刹车偏晚|Braked late|Frenada tardía|Zu spät gebremst|制動が遅い|늦은 제동
早 # m 制动，试着延后 # m 刹车。|Braked # m early. Try # m later.|Frenaste # m antes. Prueba # m después.|# m zu früh. Bremse # m später.|# m 早いです。# m 遅らせてみましょう。|# m 일찍 제동했습니다. # m 늦춰 보세요.
晚 # m 制动，试着提前 # m 刹车。|Braked # m late. Try # m earlier.|Frenaste # m tarde. Prueba # m antes.|# m zu spät. Bremse # m früher.|# m 遅いです。# m 早めてみましょう。|# m 늦게 제동했습니다. # m 앞당겨 보세요.
转向方向不同|Opposite steering|Giro opuesto|Gegenlenken|逆方向の操舵|반대 조향
最大转向的方向相反，先核对入弯点和反打时机。|Opposite peak input. Check turn-in and countersteer timing.|Giro máximo opuesto. Revisa entrada y contravolante.|Lenkspitze entgegengesetzt. Einlenken und Gegenlenken prüfen.|最大舵角が逆方向です。進入とカウンターのタイミングを確認。|최대 조향이 반대입니다. 진입과 역조향 시점을 확인하세요.
方向修正频繁|Frequent corrections|Muchas correcciones|Viele Korrekturen|修正舵が多い|잦은 조향 수정
比参考圈多修正约 # 次，试着一次平顺转入。|# extra corrections. Try one smooth turn-in.|# correcciones más. Gira con suavidad de una vez.|# Korrekturen mehr. Gleichmäßig einlenken.|修正が # 回多いです。一度で滑らかに切り込みましょう。|수정 #회 더 많음. 한 번에 부드럽게 진입하세요.
疑似推头|Possible understeer|Posible subviraje|Evtl. Untersteuern|アンダーの疑い|언더스티어 의심
转向过多|Excess steering|Giro excesivo|Zu viel Lenkeinschlag|切りすぎ|과도한 조향
峰值高 #%，|Peak up #%. |Pico un #% mayor. |Spitze +#%. |ピークが #% 高め。|최댓값이 #% 높음. 
车身转动反而更慢，试着降低入弯速度。|Less rotation. Try a slower entry.|Menor rotación. Entra más despacio.|Weniger Rotation. Langsamer einfahren.|旋回が鈍いので進入速度を下げてみましょう。|회전이 느립니다. 진입 속도를 낮춰 보세요.
减少弯中补方向。|Ease off mid-corner lock.|Reduce el giro en el centro.|In der Kurve weniger nachlenken.|途中で切り足す量を減らしましょう。|코너 중간에 덜 꺾어 보세요.
疑似甩尾|Possible oversteer|Posible sobreviraje|Evtl. Übersteuern|オーバーの疑い|오버스티어 의심
转向偏少|Less steering|Poco giro|Wenig Lenkeinschlag|操舵不足|부족한 조향
转向峰值低了 #%，|Peak down #%. |Pico un #% menor. |Spitze −#%. |ピークが #% 低め。|최댓값이 #% 낮음. 
车身转得更快，试着柔和给油。|More rotation. Feed in throttle gently.|Mayor rotación. Acelera suave.|Mehr Rotation. Sanfter Gas geben.|旋回が速いので、穏やかに加速を。|회전이 빠릅니다. 부드럽게 가속하세요.
对照走线检查是否转入太晚。|Check the lines for a late turn-in.|Revisa si giraste tarde.|Linie auf spätes Einlenken prüfen.|ラインを見て切り始めの遅れを確認。|라인을 비교해 조향 지연을 확인하세요.
给油偏晚|Late throttle|Gas tardío|Spät am Gas|加速が遅い|늦은 가속
给油偏早|Early throttle|Gas temprano|Früh am Gas|加速が早い|이른 가속
晚约 # m 给油，回正时逐步加油。|# m late. Add gas as you unwind.|# m tarde. Da gas al enderezar.|# m später. Beim Öffnen Gas aufbauen.|# m 遅め。舵を戻しながら加速を。|# m 늦음. 핸들을 풀며 가속하세요.
比参考圈早约 # m 给油，留意出弯是否推向外侧。|# m early. Watch for running wide.|# m antes. Evita abrirte en exceso.|# m früher. Auf weiten Ausgang achten.|# m 早め。出口での膨らみに注意。|# m 빠름. 탈출 시 바깥쪽 밀림을 확인하세요.
松刹过快|Abrupt release|Suelta rápida|Bremse schnell gelöst|急なブレーキ解除|급한 제동 해제
从中等压力到松开快了 # s，试着随转向逐步松刹。|Released # s faster. Ease off as you turn.|Soltaste # s antes. Suelta al girar.|# s schneller gelöst. Beim Einlenken dosiert lösen.|解除が # 秒早め。操舵に合わせ徐々に抜きましょう。|해제가 #초 빠릅니다. 조향하며 서서히 푸세요.
滑行时间偏长|Long coast|Inercia prolongada|Lange Rollphase|惰走が長い|긴 타력 주행
入弯多滑行 # s，缩短松油到制动的空档。|Coasted # s longer. Reduce time between pedals.|# s extra sin pedales. Reduce la transición.|# s länger gerollt. Pedalwechsel verkürzen.|惰走が # 秒長め。踏み替えを早く。|#초 더 타력 주행. 페달 전환을 줄이세요.
弯心走线偏移|Apex offset|Desvío del vértice|Scheitelversatz|クリップのずれ|에이펙스 차이
弯心附近横向相差约 # m，检查转入点和切弯位置。|# m lateral gap. Check turn-in and apex.|Desvío de # m. Revisa entrada y vértice.|# m Versatz. Einlenk- und Scheitelpunkt prüfen.|横ずれ約 # m。進入点とクリップを確認。|횡방향 # m 차이. 진입점과 에이펙스를 확인하세요.
弯速偏低|Low corner speed|Poca velocidad|Kurventempo gering|低い旋回速度|낮은 코너 속도
弯速低 # km/h，检查刹车力度。|# km/h slower. Check brake pressure.|# km/h menos. Revisa la presión de freno.|# km/h langsamer. Bremsdruck prüfen.|# km/h 低め。ブレーキ圧を確認。|# km/h 느림. 제동 압력을 확인하세요.
单圈数据|Single lap|Una vuelta|Einzelrunde|単独ラップ|단일 랩
此段更快|Faster section|Tramo más rápido|Schnellerer Abschnitt|この区間は速い|더 빠른 구간
节奏接近|Similar pace|Ritmo similar|Ähnliches Tempo|近いペース|비슷한 페이스
选择另一圈后即可比较。|Pick another lap to compare.|Elige otra vuelta para comparar.|Zweite Runde wählen.|別の周を選んで比較。|비교할 다른 랩을 선택하세요.
保留这段走线，观察出口的车速。|Keep this line and monitor exit speed.|Mantén la trazada y vigila la salida.|Linie halten und Ausgangstempo prüfen.|ラインを維持し出口速度を確認。|라인을 유지하고 탈출 속도를 확인하세요.
输入差异较小，保持当前节奏。|Similar inputs. Maintain this rhythm.|Controles similares. Mantén el ritmo.|Ähnliche Eingaben. Rhythmus halten.|操作はほぼ同じです。ペースを維持。|입력이 비슷합니다. 페이스를 유지하세요.
辆赛车 · 每辆车独立存储参考圈与分析设置|cars · Separate reference laps and settings per car|coches · Referencias y ajustes por coche|Autos · Eigene Referenzen und Einstellungen je Auto|台 · 車種別に基準と設定を保存|대 · 차종별 기준 랩 및 설정 저장
跟随 ACC 自动选车|Follow ACC car|Seguir coche de ACC|ACC-Auto übernehmen|ACC と車種を同期|ACC 차량 자동 선택
搜索车型或品牌|Find car or brand|Buscar coche o marca|Auto oder Marke suchen|車名・ブランドを検索|차량 또는 브랜드 검색
搜索车型|Find car|Buscar coche|Autosuche|車種検索|차량 검색
没有匹配车型|No matches|Sin resultados|Keine Treffer|該当なし|결과 없음
演示数据|Demo data|Datos de ejemplo|Demodaten|デモデータ|데모 데이터
最近练习|Latest session|Última sesión|Letzte Sitzung|最近の走行|최근 주행
圈用于校准|calibration laps|vueltas de calibración|Kalibrierrunden|周で調整|랩으로 보정
暂无记录。驾驶这辆车或导入它的遥测后即可复盘。|Drive or import a lap for this car to start.|Conduce o importa una vuelta de este coche.|Runde mit diesem Auto fahren oder laden.|走行するかデータを取り込んでください。|이 차량으로 주행하거나 랩을 가져오세요.
最快有效圈|Best valid lap|Mejor válida|Beste gültige Runde|有効ベスト|최고 유효 랩
自定义提醒阈值|Custom thresholds|Umbrales propios|Eigene Schwellen|通知しきい値|사용자 기준값
自动校准|Auto calibrate|Autocalibrar|Autokalibrierung|自動調整|자동 보정
比较同车、同赛道、同干湿条件的最近 3 至 8 个有效圈，按刹车点、转向峰值和给油点的波动调整提醒阈值。少于 3 圈时使用默认值。|Uses variation in braking, steering and throttle over the last 3–8 valid laps with the same car, track and wet/dry state. Defaults apply below three laps.|Ajusta avisos según freno, giro y gas de las últimas 3–8 vueltas válidas con el mismo coche, pista y humedad. Antes de tres usa valores base.|Schwankungen bei Bremse, Lenkung und Gas der letzten 3–8 gültigen Runden mit gleichem Auto, Kurs und Nässezustand bestimmen die Schwellen. Zuvor gelten Standardwerte.|同じ車種、コース、乾湿条件の直近 3～8 有効周から制動、操舵、加速のばらつきを計算します。3 周未満では初期値を使用。|같은 차종, 트랙, 건조·젖음 조건에서 최근 유효 3~8랩의 제동, 조향, 가속 편차로 조정합니다. 3랩 미만은 기본값입니다.
刹车点差异|Brake point gap|Dif. de frenada|Bremspunktabstand|制動位置の差|제동 지점 차이
转向峰值差异|Peak steering gap|Dif. de giro|Lenkmaximum-Differenz|最大操舵の差|최대 조향 차이
给油点差异|Throttle point gap|Dif. de gas|Gaspunktabstand|加速位置の差|가속 지점 차이
保存本车设置|Save car settings|Guardar ajustes|Auto speichern|車両設定を保存|차량 설정 저장
分析这辆车|Analyze car|Analizar coche|Auto analysieren|この車を分析|이 차량 분석
导入本车数据|Import laps|Importar vueltas|Runden laden|ラップ取込|랩 가져오기
手动选车用于查看记录和设置。实时采集始终保留游戏报告的车型，防止混用数据。|Manual selection is for review. Live capture uses the car reported by ACC.|La selección manual sirve para revisar. En vivo se usa el coche de ACC.|Die manuelle Wahl gilt zur Analyse. Live wird das ACC-Auto erfasst.|手動選択は分析用です。計測時には ACC の車種を使用します。|수동 선택은 분석용입니다. 실시간 기록은 ACC 차종을 사용합니다.
已更新本车设置|Car settings saved|Ajustes guardados|Einstellungen gespeichert|車両設定を保存しました|차량 설정 저장됨
ACC 全部 25 条赛道 · 11 条本体与 14 条 DLC 赛道|All 25 ACC tracks · 11 base and 14 DLC|25 circuitos de ACC · 11 base y 14 DLC|Alle 25 ACC-Strecken · 11 Basis und 14 DLC|ACC 全 25 コース · 本編 11 と DLC 14|ACC 전체 25개 트랙 · 기본 11개 및 DLC 14개
搜索赛道|Find track|Buscar pista|Streckensuche|コース検索|트랙 검색
名称、国家或代码|Name, country or code|Nombre, país o código|Name, Land oder Code|コース名、国、コード|이름, 국가 또는 코드
筛选赛道|Filter tracks|Filtrar circuitos|Strecken filtern|コースの絞り込み|트랙 필터
全部赛道|All tracks|Todos los circuitos|Alle Strecken|全コース|모든 트랙
地点|Country|País|Land|国|국가
约长|Length ≈|Longitud ≈|Länge ≈|全長 ≈|길이 ≈
内容包|Pack|Paquete|Paket|パック|팩
本车目标|Car target|Objetivo|Autoziel|車両目標|차량 목표
练习|Practice|Práctica|Training|練習|연습
自定义|Custom|Personalizar|Eigene Zeit|カスタム|사용자 설정
查看 # 圈|View # laps|Ver # vueltas|# Runden zeigen|# 周を見る|#랩 보기
设置目标|Set target|Fijar objetivo|Ziel setzen|目標設定|목표 설정
本体|Base game|Base|Basisspiel|本編|기본
实跑全圈后按 ACC 坐标绘制走线。除蒙扎预设弯号外，其余弯道按转向自动编号。赛道库只统计你的本地记录。|A full lap maps your ACC line. Corners are detected from steering except at Monza. Only local laps count here.|Una vuelta completa dibuja tu línea. El giro identifica las curvas salvo en Monza. Solo se cuentan vueltas locales.|Eine volle Runde zeichnet deine Linie. Außer in Monza werden Kurven aus der Lenkung abgeleitet. Nur eigene Runden zählen.|完走後に走行ラインを表示。モンツァ以外は操舵からコーナーを検出。ローカル記録のみ集計。|완주 후 주행 라인을 표시합니다. 몬차 외에는 조향으로 코너를 감지합니다. 로컬 랩만 집계합니다.
保存目标|Save target|Guardar objetivo|Ziel speichern|目標を保存|목표 저장
恢复|Reset|Restaurar|Zurücksetzen|リセット|초기화
默认采用 ACC GT3 干地参考。|Default is dry ACC GT3. |Base GT3 en seco. |Standard ist ACC GT3 trocken. |初期値は ACC GT3 ドライです。|기본값은 ACC GT3 건조 기록입니다. 
当前组合需要自设目标。|Set your own target. |Fija tu objetivo. |Eigenes Ziel setzen. |目標を手動で設定。|직접 목표를 설정하세요. 
本车的本地记录|Local laps for this car|Vueltas locales del coche|Lokale Runden dieses Autos|この車の記録|이 차량의 로컬 랩
暂无本车记录，开始练习后自动识别赛道并生成地图。|No laps yet. Drive to detect the track and map your line.|Sin vueltas. Conduce para detectar la pista y crear el mapa.|Noch keine Runden. Fahre für Streckenerkennung und Karte.|走行するとコースを認識し、地図を生成します。|주행하면 트랙을 감지하고 지도를 만듭니다.
演示回放|Demo replay|Repetición demo|Demo-Wiedergabe|デモ再生|데모 재생
本地圈速回放|Lap replay|Repetición local|Lokale Wiedergabe|ラップ再生|랩 재생
正在连接本机采集程序|Connecting to recorder|Conectando al grabador|Verbindung zum Rekorder|記録アプリに接続中|기록기에 연결 중
进入 ACC 驾驶座开始采集。离开维修区并通过起点后开始记录完整圈。|Enter the ACC cockpit. Leave the pits and cross the line to begin a full lap.|Entra en cabina, sal de boxes y cruza la meta para iniciar una vuelta.|Ins ACC-Cockpit wechseln, die Box verlassen und die Linie überqueren.|コックピットに入り、ピットを出てラインを通過してください。|ACC 운전석에서 피트를 나와 출발선을 통과하세요.
连接说明|Connection guide|Cómo conectar|Verbindungshilfe|接続方法|연결 방법
查看回放|View replay|Ver repetición|Wiedergabe|再生を見る|리플레이 보기
继续回放|Resume|Continuar|Fortsetzen|再開|계속
全屏仪表|Full screen|Pantalla completa|Vollbild|全画面|전체 화면
当前圈|Current lap|Vuelta actual|Aktuelle Runde|現在の周|현재 랩
与参考圈差距|Reference delta|Dif. de referencia|Referenzdelta|基準差|기준과 차이
上一圈评分|Last score|Última nota|Letzte Wertung|前周の点数|직전 점수
转向输入|Steering|Dirección|Lenkung|操舵入力|조향 입력
赛道位置|Track position|Posición en pista|Streckenposition|走行位置|트랙 위치
轮胎状态|Tyres|Neumáticos|Reifen|タイヤ|타이어
胎压|Pressure|Presión|Druck|空気圧|공기압
胎芯温度|Core temp.|Temp. interna|Kerntemp.|内部温度|내부 온도
回放来自所选圈，转向盘动画为输入示意。|Replaying the selected lap. Steering shows relative input.|Vuelta elegida. El volante muestra la entrada relativa.|Gewählte Runde. Das Lenkrad zeigt relative Eingaben.|選択した周の再生。ハンドルは相対入力を示します。|선택한 랩 재생 중. 휠은 상대 입력을 나타냅니다.
采集程序在本机读取游戏输入。请保持程序运行，完整圈自动保存在当前浏览器。|Leave the local recorder open. Full laps save automatically in this browser.|Mantén el grabador abierto. Las vueltas se guardan en este navegador.|Rekorder geöffnet lassen. Runden werden im Browser gespeichert.|記録アプリは起動したままにします。完走した周はブラウザーに保存。|기록기를 켜 두세요. 완주 기록은 이 브라우저에 자동 저장됩니다.
查看成绩|Results|Resultados|Ergebnisse|結果|결과
左前|Front left|Del. izq.|Vorne links|左前|왼쪽 앞
右前|Front right|Del. der.|Vorne rechts|右前|오른쪽 앞
左后|Rear left|Tras. izq.|Hinten links|左後|왼쪽 뒤
右后|Rear right|Tras. der.|Hinten rechts|右後|오른쪽 뒤
赛道|Track|Circuito|Strecke|コース|트랙
气温|Air|Aire|Luft|気温|기온
回放|Replay|Repetición|Wiedergabe|再生|재생
维修区|Pits|Boxes|Box|ピット|피트
本圈无效|Invalid lap|Vuelta inválida|Ungültige Runde|無効周|무효 랩
完成首圈后显示完整路线|Map after one lap|Mapa tras una vuelta|Karte nach einer Runde|1 周後に地図を表示|첫 랩 후 지도 표시
当前圈缺少位置数据|No position data|Sin posición|Keine Positionsdaten|位置データなし|위치 데이터 없음
无坐标 · 按赛道距离显示|No coordinates · track distance|Sin coordenadas · distancia|Keine Koordinaten · Strecke|座標なし · 距離で表示|좌표 없음 · 거리로 표시
等待 ACC|Waiting for ACC|Esperando ACC|Warte auf ACC|ACC 待機中|ACC 대기
回放暂停采集|Replay · paused|Repetición · pausa|Replay · Pause|再生中 · 記録停止|재생 중 · 기록 중지
采集中|Recording|Grabando|Aufnahme|記録中|기록 중
游戏已暂停|Game paused|Juego en pausa|Spiel pausiert|一時停止中|게임 일시 정지
等待进入赛道|Waiting for track|Esperando pista|Warte auf Strecke|コース待機中|트랙 대기
等待游戏数据|Waiting for data|Esperando datos|Warte auf Daten|データ待機中|데이터 대기
未连接|Offline|Sin conexión|Offline|未接続|연결 안 됨
等待通过起点|Cross the start line|Cruza la meta|Startlinie überqueren|スタートライン通過待ち|출발선 통과 대기
已记录完整圈|Lap recorded|Vuelta guardada|Runde erfasst|記録完了|랩 기록됨
已保存无效圈|Invalid lap saved|Vuelta inválida guardada|Ungültige Runde gespeichert|無効周を保存|무효 랩 저장
上一圈数据不完整，已跳过|Incomplete lap skipped|Vuelta incompleta omitida|Unvollständige Runde übersprungen|不完全な周を除外|불완전한 랩 제외
检测到跳转，等待下一圈|Jump detected. Waiting for next lap|Salto detectado. Esperando vuelta|Sprung erkannt. Warte auf nächste Runde|位置が飛んだため次周待ち|위치 변경 감지. 다음 랩 대기
约|≈|≈|≈|約|약
车内设置|In-car settings|Controles del coche|Fahrzeugeinstellungen|車内設定|차량 설정
调校笔记|Setup notes|Notas|Setup-Notizen|セットメモ|세팅 메모
起始油量|Start fuel|Combustible inicial|Startmenge|初期燃料|시작 연료
消耗|Used|Uso|Verbrauch|消費|소모
单项对照|Single-variable test|Prueba individual|Einzelvergleich|単項目比較|단일 변수 비교
有效圈|Valid laps|Válidas|Gültig|有効周|유효 랩
中位圈速|Median lap|Mediana|Medianzeit|中央値|랩 중앙값
每圈耗油|Fuel/lap|Consumo/vuelta|Sprit/Runde|周回燃費|랩당 연료
平均出弯速度|Avg. exit speed|Salida media|Ø Ausgangstempo|平均脱出速度|평균 탈출 속도
平均制动距离|Avg. brake distance|Frenada media|Ø Bremsweg|平均制動距離|평균 제동 거리
仅比较同车型、同赛道、同胎种、同抓地等级的有效圈。相对分析圈，起始油量相差不超过 8 L，赛道温差不超过 4 °C，其他四项设置保持一致。表中采用各圈的中位数。数据反映关联，无法排除车手、调校及交通影响。|Medians use valid laps matching car, track, tyre type, grip and four other settings within 8 L and 4 °C of this lap. Driving, setup and traffic may also affect results.|Medianas de vueltas válidas con mismo coche, pista, neumático, agarre y otros cuatro ajustes, dentro de 8 L y 4 °C. Influyen conducción, reglaje y tráfico.|Mediane gültiger Runden mit gleichem Auto, Kurs, Reifen, Grip und vier weiteren Einstellungen bei max. 8 L und 4 °C Abweichung. Fahrer, Setup und Verkehr können mitwirken.|同じ車種・コース・タイヤ・グリップ・他 4 設定、燃料差 8 L・路温差 4 °C 以内の有効周の中央値です。走りや混雑も影響します。|차종, 트랙, 타이어, 접지력 및 나머지 네 설정이 같고 연료 차이 8 L, 노면 온도 차이 4 °C 이내인 유효 랩의 중앙값입니다. 주행, 세팅, 트래픽 영향도 있습니다.
BB 为游戏共享内存原始比例，与部分车型仪表有固定偏移。TC2 对应 TC Cut，部分车不提供。* 表示本圈中途有调整。|Raw BB may differ from the dash. TC2 means TC Cut where available. * changed during lap.|BB bruto puede diferir del tablero. TC2 es TC Cut si existe. * cambio en vuelta.|BB-Rohwert kann vom Display abweichen. TC2 steht für TC Cut, falls verfügbar. * in der Runde geändert.|BB の生値は車載表示と異なる場合があります。TC2 は対応車の TC Cut。* は周回中の変更。|BB 원시값은 계기판과 다를 수 있습니다. TC2는 지원 차량의 TC Cut입니다. * 랩 도중 변경.
圈内调整|Changes|Cambios|Änderungen|走行中の変更|주행 중 변경
本圈没有检测到设置变化。|No setting changes.|Sin cambios.|Keine Änderungen.|変更なし。|변경 없음.
逐弯介入与挡位|Aids and gears by corner|Ayudas y marchas por curva|Eingriffe und Gänge je Kurve|コーナー別介入とギア|코너별 개입과 기어
红色为分析圈，蓝色为参考圈|Red lap · blue reference|Vuelta roja · referencia azul|Runde rot · Referenz blau|赤が対象・青が基準|빨강 분석 · 파랑 기준
设定|Level|Nivel|Stufe|設定|설정
秒数|s|s|s|秒|초
弯心挡位|Apex gear|Marcha al vértice|Gang am Scheitel|頂点ギア|에이펙스 기어
出口速度|Exit speed|Vel. de salida|Ausgangstempo|脱出速度|탈출 속도
出口|Exit|Salida|Ausgang|出口|탈출
加速增量|Speed gain|Ganancia|Zuwachs|速度増分|속도 증가
制动距离|Braking|Frenada|Bremsweg|制動距離|제동 거리
建议|Advice|Consejos|Tipps|助言|팁
条 · 详情|· Details|· Detalles|· Details|件 · 詳細|개 · 상세
出口速度与加速增量按弯心后约 90 m 测算，连续弯可能包含下一弯。制动距离累计刹车超过 10% 的路段。点选弯道查看介入起点和改进建议。|Exit sampled about 90 m past the apex, possibly in the next corner. Braking distance counts input above 10%. Select a corner for details.|Salida a unos 90 m del vértice, quizá en la curva siguiente. Frenada superior al 10%. Pulsa una curva.|Ausgang etwa 90 m nach dem Scheitel, ggf. in der nächsten Kurve. Bremsweg über 10% Eingabe. Kurve für Details wählen.|頂点の約 90 m 先で計測。次のコーナーを含む場合があります。制動は 10% 超。コーナーで詳細表示。|에이펙스 약 90 m 뒤 기준이며 다음 코너가 포함될 수 있습니다. 제동은 10% 초과 기준. 코너를 눌러 확인하세요.
轮胎与刹车温度|Tyres and brakes|Neumáticos y frenos|Reifen und Bremsen|タイヤとブレーキ|타이어 및 브레이크
平均胎压|Avg. pressure|Presión media|Ø Druck|平均空気圧|평균 공기압
胎芯均温|Avg. core|Temp. interna media|Ø Kern|平均内部温度|평균 내부 온도
刹车均温|Avg. brake|Freno medio|Ø Bremse|平均ブレーキ温度|평균 제동 온도
刹车峰值|Peak brake|Freno máx.|Bremse max.|最高ブレーキ温度|최고 제동 온도
前轴 · 左减右|Front · L−R|Delante · I−D|Vorne · L−R|前輪 · 左−右|전륜 · 좌−우
后轴 · 左减右|Rear · L−R|Detrás · I−D|Hinten · L−R|後輪 · 左−右|후륜 · 좌−우
本次长距离变化|Stint trends|Evolución|Stintverlauf|スティント推移|스틴트 추세
圈|laps|vueltas|Runden|周|랩
胎温|Tyre temp.|Temp. neum.|Reifen|タイヤ温度|타이어 온도
刹车温度|Brake temp.|Temp. freno|Bremse|ブレーキ温度|브레이크 온도
耗油|Fuel used|Consumo|Verbrauch|消費燃料|연료 소모
转入点|Turn-in|Entrada|Einlenkpunkt|進入点|진입점
全油门位置|Full throttle|Gas a fondo|Vollgas|全開位置|전개 지점
二次收油|Re-lifts|Levantadas|Erneutes Lupfen|再リフト|재감속
首次|First|Primera|Erster|初回|최초
油刹重叠|Pedal overlap|Solape|Pedalüberlappung|ペダル重複|페달 겹침
挡位、踏板与电控|Gears, pedals and aids|Marchas, pedales y ayudas|Gänge, Pedale und Hilfen|ギア・ペダル・電子制御|기어, 페달, 전자 장치
条建议|tips|consejos|Tipps|件|개 팁
记录尾翼、防倾杆、差速器、悬挂、胎压设置和驾驶感受|Wing, roll bars, diff, suspension, pressures and feel|Alerón, barras, diferencial, suspensión, presión y sensaciones|Flügel, Stabis, Differenzial, Fahrwerk, Druck und Gefühl|ウイング、スタビ、デフ、足回り、空気圧、感触|윙, 안티롤바, 차동 기어, 서스펜션, 공기압, 주행감
演示笔记仅本次页面有效。|Demo notes last until refresh.|Notas de demo hasta recargar.|Demonotizen bis zum Neuladen.|デモメモは更新まで。|데모 메모는 새로고침 전까지 유지됩니다.
保存在本机，完整 JSON 导出包含本条笔记。|Saved locally and included in JSON.|Guardado localmente y en JSON.|Lokal und in JSON gespeichert.|ローカル保存、JSON 出力に含まれます。|로컬에 저장되고 JSON에 포함됩니다.
保存笔记|Save notes|Guardar notas|Notizen speichern|メモ保存|메모 저장
已保存笔记|Notes saved|Notas guardadas|Gespeichert|保存しました|저장됨
前制动比|Brake bias|Reparto|Bremsbalance|前輪配分|전륜 배분
发动机地图|Engine map|Mapa motor|Motor-Mapping|エンジンマップ|엔진 맵
变化|Changed|Cambio|Geändert|変更|변경
湿地胎|Wets|Lluvia|Regenreifen|ウェットタイヤ|웨트 타이어
干地胎|Slicks|Lisos|Slicks|スリック|슬릭
弯心比参考圈低 # 挡，出口慢 # km/h。先保持 TC 不变，试一次少降一挡。|# gear(s) lower at apex, # km/h slower on exit. Keep TC fixed and try one fewer downshift.|# marchas menos, salida # km/h más lenta. Mantén TC y prueba una marcha más.|# Gänge tiefer, Ausgang # km/h langsamer. TC halten und einmal weniger herunterschalten.|頂点で # 段低く出口で # km/h 遅め。TC を固定し 1 段高く試しましょう。|에이펙스 #단 낮고 탈출은 # km/h 느립니다. TC를 유지하고 한 단 높여 보세요.
TC 介入 # s。先平顺给油并比较出口速度，再单独测试相邻 TC 档。|TC active # s. Smooth the throttle, compare exit speed, then test one TC step.|TC activo # s. Acelera suave, compara la salida y prueba otro nivel cercano.|TC # s aktiv. Sanft Gas geben, Ausgangstempo vergleichen, dann eine TC-Stufe testen.|TC 介入 # 秒。穏やかに加速して出口速度を比較後、TC を 1 段変えて確認。|TC #초 개입. 부드럽게 가속해 탈출 속도를 비교한 뒤 TC 한 단계만 바꿔 보세요.
ABS 介入 # s。对照刹车压力和距离，先尝试随车速下降逐步松刹。|ABS active # s. Check brake input and distance. Ease off as speed drops.|ABS activo # s. Compara frenada y distancia. Suelta al bajar la velocidad.|ABS # s aktiv. Druck und Weg vergleichen. Mit sinkendem Tempo lösen.|ABS 介入 # 秒。圧力と距離を比較し、減速に合わせて抜きましょう。|ABS #초 개입. 제동 압력과 거리를 비교하고 감속하며 서서히 푸세요.
刹车和油门同时超过 8% 共 # s，检查踏板死区和脚部衔接。|Both pedals above 8% for # s. Check dead zones and transitions.|Ambos pedales sobre 8% durante # s. Revisa zonas muertas y transición.|Beide Pedale über 8% für # s. Totzonen und Wechsel prüfen.|両ペダル 8% 超が # 秒。遊びと踏み替えを確認。|두 페달 모두 8% 초과 #초. 데드존과 전환을 확인하세요.
弯心后再次收油 # 次。检查是否过早给油或需要留更多出弯空间。|# lifts after apex. Check for early gas or a tight exit.|# levantadas tras el vértice. Revisa gas temprano y espacio de salida.|# Mal nach dem Scheitel gelupft. Frühes Gas und Platz prüfen.|頂点後 # 回戻しています。加速時期と出口の余裕を確認。|정점 이후 #회 감속. 이른 가속과 탈출 공간을 확인하세요.
开始转向的位置不同。对照走线判断入弯时机，先固定刹车点再试。|Different turn-in. Compare lines with a fixed brake point.|Distinto giro inicial. Compara trazadas frenando en el mismo punto.|Anderer Einlenkpunkt. Linien bei gleichem Bremspunkt vergleichen.|進入位置が違います。制動点を固定して比較。|진입점이 다릅니다. 제동 지점을 고정하고 라인을 비교하세요.
没有可靠的|No reliable|Sin lectura fiable de|Keine verlässlichen Werte für|値が不明|신뢰할 수 없는 값
读数。请核对车型是否支持此项和数据来源。|data. Check car support and source.|. Comprueba compatibilidad y fuente.|. Auto und Quelle prüfen.|。車種とデータ元を確認。|. 차량 지원과 출처 확인.
本圈中途调过|Changed mid-lap|Cambio en vuelta|Während der Runde geändert|走行中に変更|랩 중 변경
。建议保持一套设置跑完整圈，再做单变量比较。|. Keep settings fixed for one full lap.|. Mantén el ajuste una vuelta completa.|. Eine Runde unverändert fahren.|。1 周は固定してください。|. 한 랩 동안 고정하세요.
组的中位圈速比|median vs|mediana frente a|Median gegenüber|の中央値は|중앙값 비교 대상
组快 # s。|· # s faster. |· # s más rápida. |· # s schneller. |より # 秒速い。|보다 #초 빠름. 
差距很小，优先选择更稳定的一组。|Small gap. Prefer consistency.|Poca diferencia. Prioriza constancia.|Kaum Unterschied. Konstanz bevorzugen.|僅差なら安定重視。|근소한 차이입니다. 일관성을 우선하세요.
建议换个出场顺序复测，排除熟练度和轮胎变化。|Retest in reverse order to check practice and tyre effects.|Repite en orden inverso para controlar práctica y neumáticos.|Reihenfolge wechseln, um Lern- und Reifeneffekte zu prüfen.|順序を逆にして慣れとタイヤの影響を確認。|순서를 바꿔 숙련도와 타이어 영향을 확인하세요.
先用相同挡位和给油方式，对照出弯 TC 介入秒数和出口速度。|Match gear and throttle. Compare TC duration and exit speed. |Iguala marcha y gas. Compara duración del TC y salida. |Gang und Gas gleich halten. TC-Dauer und Ausgangstempo vergleichen. |ギアと加速を揃え TC 時間と出口速度を比較。|기어와 가속을 맞추고 TC 개입 시간과 탈출 속도를 비교하세요. 
先固定制动点和 BB，比较 ABS 介入时间、制动距离和入弯稳定性。|Fix brake point and BB. Compare ABS duration, distance and stability. |Fija frenada y BB. Compara ABS, distancia y estabilidad. |Bremspunkt und BB halten. ABS-Dauer, Weg und Stabilität vergleichen. |制動点と BB を固定し ABS 時間、距離、安定性を比較。|제동점과 BB를 고정하고 ABS 시간, 거리, 안정성을 비교하세요. 
若车辆支持 TC2，固定 TC，仅改变切扭设置并比较出弯速度。|If available, vary only TC2 with TC fixed. Compare exit speeds. |Si existe, varía solo TC2 y compara la salida. |Nur TC2 ändern, falls verfügbar. Ausgangstempo vergleichen. |対応車では TC2 のみ変更し、出口速度を比較。|지원 시 TC2만 바꾸고 탈출 속도를 비교하세요. 
先保持 ABS 不变，按游戏仪表调整一小格，比较刹车距离和入弯修正次数。|Hold ABS. Test one BB step and compare braking distance and corrections. |Mantén ABS. Cambia un paso BB y compara distancia y correcciones. |ABS halten. Eine Stufe BB testen, Bremsweg und Korrekturen vergleichen. |ABS を固定し BB を 1 段動かし、距離と修正を比較。|ABS 고정 후 BB 한 단계로 제동 거리와 수정을 비교하세요. 
先固定油量和轮胎，比较每圈耗油与圈速。地图编号的含义取决于车型。|Match tyres and fuel. Compare consumption and time. Maps vary by car. |Iguala neumáticos y carga. Compara consumo y tiempo. Mapas según coche. |Reifen und Sprit gleich halten. Verbrauch und Zeit vergleichen. Maps sind fahrzeugabhängig. |燃料とタイヤを揃え燃費と時間を比較。番号は車種別です。|연료와 타이어를 맞추고 연비와 기록을 비교하세요. 맵은 차종별로 다릅니다. 
当前没有两组各 3 圈的可比记录。|Need two comparable sets. |Faltan dos grupos comparables. |Zwei Vergleichsgruppen nötig. |比較できる 2 組が必要。|비교 가능한 두 그룹이 필요합니다. 
每组至少跑 3 个有效圈。|At least 3 valid laps each.|Al menos 3 vueltas válidas por grupo.|Je 3 gültige Runden oder mehr.|各 3 有効周以上。|그룹당 유효 3랩 이상.
正在查找本机程序|Finding recorder|Buscando grabador|Rekorder wird gesucht|記録アプリを検索中|기록기 찾는 중
尚未连接|Disconnected|Sin conexión|Getrennt|未接続|미연결
在运行 ACC 的 Windows 电脑上使用|Use on the Windows PC running ACC|Usa el PC Windows que ejecuta ACC|Auf dem Windows-PC mit ACC verwenden|ACC と同じ Windows PC で使用|ACC 실행 중인 Windows PC에서 사용
桌面采集器已启动。|Recorder running.|Grabador activo.|Rekorder aktiv.|記録アプリ起動済み。|기록기 실행 중.
正常连接方向盘和踏板，进入 ACC 驾驶座。请勿同时运行其他 Assetto Corsa 游戏。|Connect your wheel and pedals. Enter the ACC cockpit. Close other Assetto Corsa games.|Conecta volante y pedales. Entra en ACC. Cierra otros juegos Assetto Corsa.|Lenkrad und Pedale anschließen. Ins ACC-Cockpit wechseln. Andere Assetto-Corsa-Spiele schließen.|ホイールとペダルを接続して ACC に乗車。他の Assetto Corsa は終了。|휠과 페달을 연결하고 ACC에 탑승하세요. 다른 Assetto Corsa 게임은 종료하세요.
通过起点后跑两个完整有效圈，打开「圈速分析」对比两圈。第一圈也能查看基础数据。|Cross the line and drive two valid laps to compare. One full lap unlocks basic analysis.|Cruza la meta y completa dos vueltas válidas para comparar. Una permite el análisis básico.|Nach der Linie zwei gültige Runden zum Vergleich fahren. Eine genügt für Grunddaten.|ライン通過後に有効 2 周で比較、1 周でも基本分析ができます。|출발선 통과 후 유효 2랩으로 비교합니다. 1랩부터 기본 분석이 가능합니다.
实时仪表|Live dash|Panel en vivo|Live-Anzeige|ライブ表示|실시간 계기판
程序仅在 127.0.0.1:18742 读取遥测。请保留采集窗口。若浏览器限制本机访问，请使用程序自动打开的窗口。|127.0.0.1:18742 only. Keep the recorder open. If blocked, use the dashboard it opens.|Solo 127.0.0.1:18742. Mantén abierto el grabador. Si hay bloqueo, usa su ventana.|Nur 127.0.0.1:18742. Rekorder offen lassen. Bei Sperre sein eigenes Fenster nutzen.|127.0.0.1:18742 のみ。起動したまま専用の画面をお使いください。|127.0.0.1:18742 전용. 기록기를 유지하고 차단 시 앱 창을 사용하세요.
选择文件或拖放到这里|Choose or drop files|Selecciona o suelta archivos|Dateien wählen oder ablegen|ファイルを選択またはドロップ|파일 선택 또는 드롭
CSV 须保留表头，转向用带正负号的原始输入，油门与刹车为 0–100。可选 gear、rpm、sector（0–2）和坐标。暂不支持直接导入 MoTeC 的 .ld 文件。|Keep CSV headers. Signed steering, pedals 0–100. Optional gear, rpm, sector (0–2) and coordinates. MoTeC .ld unsupported.|Conserva cabeceras. Giro con signo, pedales 0–100. Opcionales gear, rpm, sector (0–2) y coordenadas. Sin MoTeC .ld.|CSV-Kopfzeile behalten. Lenkung mit Vorzeichen, Pedale 0–100. Optional gear, rpm, sector (0–2) und Koordinaten. Kein MoTeC .ld.|CSV ヘッダー必須。操舵は符号付、ペダルは 0～100。gear、rpm、sector (0–2) と座標は任意。MoTeC .ld 非対応。|CSV 헤더 유지. 조향은 부호 포함, 페달 0~100. gear, rpm, sector (0–2), 좌표는 선택. MoTeC .ld 미지원.
CSV 示例|CSV sample|Ejemplo CSV|CSV-Beispiel|CSV 見本|CSV 예시
单圈文件超过|File exceeds|Archivo supera|Datei größer als|容量超過|파일 크기 초과
这一圈已经导入。|Duplicate lap.|Vuelta duplicada.|Doppelte Runde.|取込済み。|중복 랩.
已导入|Imported|Importadas|Importiert|取込済|가져옴
部分文件未导入|Import errors|Errores de importación|Importfehler|取込エラー|가져오기 오류
重新选择|Try again|Reintentar|Erneut wählen|再選択|다시 선택
本机存储空间不足或不可用，请先导出圈速文件。|Storage unavailable. Export laps now.|Sin espacio. Exporta las vueltas.|Speicher fehlt. Runden exportieren.|保存できません。出力してください。|저장 불가. 랩을 내보내세요.
无效圈|Invalid lap|Vuelta inválida|Ungültige Runde|無効周|무효 랩
得分|Score|Puntos|Punkte|得点|점수
秒|seconds|segundos|Sekunden|秒|초
未找到采集程序，正在重试|Recorder not found. Retrying|Grabador no encontrado. Reintentando|Rekorder fehlt. Neuer Versuch|再接続中|기록기 재연결 중
重连中|Retrying|Reconectando|Verbinde erneut|再接続中|재연결 중
本地记录|Local laps|Locales|Lokale Runden|端末の記録|로컬 기록
演示圈|Demo lap|Vuelta demo|Demorunde|デモ周|데모 랩
数据来源|Data source|Fuente|Datenquelle|データ元|데이터 출처
当前为模拟演示数据，不计入你的真实成绩。|Synthetic demo laps are excluded from your results.|La demo simulada se excluye de tus resultados.|Simulierte Demorunden zählen nicht zu deinen Ergebnissen.|デモは成績に含まれません。|가상 데모 기록은 실제 결과에서 제외됩니다.
当前数据保存在本机浏览器。|Stored in this browser.|Guardado en el navegador.|In diesem Browser gespeichert.|ブラウザーに保存。|브라우저에 저장됨.
最近记录|Latest laps|Últimas vueltas|Letzte Runden|最新ラップ|최근 랩
完圈语音|Voice alerts|Voz|Sprachausgabe|音声通知|음성 알림
完圈后播报圈速和得分|Announce lap time and score|Anunciar tiempo y puntos|Zeit und Punkte ansagen|タイムと点数を読み上げる|랩 타임 및 점수 안내
使用系统支持的语音，仅在实时采集时播报。|During live recording with a supported system voice.|Solo en directo con voz compatible.|Nur bei Live-Aufnahme mit Systemstimme.|計測中のみ対応音声で通知。|실시간 기록 중 지원 음성으로만 안내.
开始采集|Start recording|Grabar|Aufnahme starten|記録開始|기록 시작
打开桌面版后进入 ACC 驾驶座，保持仪表窗口运行。浏览器的本地记录可能随清除网站数据而消失，请及时导出重要圈速。|Leave DTR open in the cockpit. Export laps before clearing browser data.|Mantén DTR abierto. Exporta antes de borrar datos del navegador.|DTR geöffnet lassen. Vor dem Löschen der Browserdaten exportieren.|DTR を起動したまま使用。ブラウザー消去前に出力してください。|DTR을 켜 두세요. 브라우저 데이터를 지우기 전에 내보내세요.
点击顶部圈速切换。默认选择另一圈同车、同赛道、同干湿条件的最快有效圈。新最快圈会和之前的最快圈比较。|Select times above to change laps. Default is the fastest other valid lap for this car, track and wet/dry state. Demo is separate.|Cambia vueltas arriba. Se compara con la otra válida más rápida en mismo coche, pista y estado seco o mojado. Demo aparte.|Oben Runden wählen. Referenz ist die schnellste andere gültige Runde bei gleichem Auto, Kurs und Nässezustand. Demo separat.|上で周を変更。同じ車、コース、乾湿の他の有効ベストが基準です。デモは別扱い。|상단에서 랩 선택. 같은 차량, 트랙, 건조·젖음 조건의 다른 최고 유효 랩이 기본 기준입니다. 데모는 분리합니다.
复盘方式|Review|Análisis|Auswertung|振り返り|분석 방법
点赛道弯号或建议查看曲线和走线。按赛道进度对齐，正值为用时更长。地图显示局部差距，右侧显示完整弯段差距。蒙扎预设弯号为近似位置，其他赛道的 C 编号由转向峰值自动识别，距离按速度积分估算。|Select a corner. Positive delta means slower at matched progress. Map shows local gaps, tips show section gaps. Monza turns are approximate. Elsewhere C markers use steering peaks. Distance integrates speed.|Pulsa una curva. Positivo indica más tiempo a igual avance. Mapa local y consejos por tramo. Monza es aproximado. Las C usan picos de giro. Distancia integrada.|Kurve wählen. Positiv bedeutet langsamer bei gleichem Fortschritt. Karte lokal, Tipps je Abschnitt. Monza angenähert, C aus Lenkspitzen. Weg aus Geschwindigkeit.|コーナーを選択。進行度で揃え、正なら遅れ。地図は局所、助言は区間。モンツァは概算、他の C は操舵ピーク。距離は速度から算出。|코너를 선택하세요. 같은 진행도에서 양수는 느림입니다. 지도는 국소, 팁은 구간 차이입니다. 몬차는 근사치, 다른 C는 조향 정점입니다. 거리는 속도 적분값입니다.
刹车点取达到 10% 的起点，给油点取弯心附近达到 35% 的位置。带刹转向统计刹车 5–80% 且转向输入超过 6% 的重叠时间。转向以游戏输入的百分比示意，推头和甩尾提示仅为线索。|Brake threshold 10%, throttle near apex 35%. Trail time uses 5–80% brake and over 6% steering. Steering is game input. Balance warnings are estimates.|Freno 10%, gas al vértice 35%. Solape con 5–80% de freno y más de 6% de giro del juego. Avisos estimados.|Bremse ab 10%, Gas am Scheitel ab 35%. Überlappung bei 5–80% Bremse und über 6% Lenkung im Spiel. Balance nur geschätzt.|ブレーキ 10%、頂点付近の加速 35%。制動 5～80% と操舵 6% 超の重なりを測定。操舵はゲーム入力、挙動は推定。|제동 10%, 정점 부근 가속 35% 기준. 제동 5~80%와 조향 6% 초과의 겹침을 측정합니다. 게임 조향 기준이며 거동은 추정입니다.
评分与换挡|Scoring and shifts|Puntos y cambios|Wertung und Schalten|採点とシフト|채점 및 변속
AM、Pro、超 Pro 只按圈速计分。换挡时机以两圈同一组挡位的换挡距离比较，只有一圈出现的挡位会单独标记。短于 0.85 秒的反向换挡会被提示。|All tiers use pace only. We match identical shifts by distance and flag unmatched shifts and reversals under 0.85 s.|Solo cuenta el tiempo. Comparamos cambios iguales por distancia, señalamos únicos e inversos en menos de 0,85 s.|Nur Rundenzeit zählt. Gleiche Gangwechsel nach Weg vergleichen. Einzelne und Gegenwechsel unter 0,85 s markieren.|時間のみ採点。同じ変速の位置を比較。片側のみと 0.85 秒未満の逆変速を表示。|기록만 채점. 같은 변속의 위치를 비교하며 한쪽에만 있는 변속과 0.85초 미만 역변속을 표시합니다.
语音设置|Voice settings|Ajustes de voz|Sprachoptionen|音声設定|음성 설정
演示|Demo|Demo|Demo|デモ|데모
最快|Best|Mejor|Beste|最速|최고
暂无可用的有效参考圈。|No valid reference yet.|Sin referencia válida.|Keine gültige Referenz.|有効な基準なし。|유효 기준 랩 없음.
已断开，重新连接可继续读取。|Disconnected. Reconnect to resume.|Desconectado. Conecta para seguir.|Getrennt. Zum Fortsetzen verbinden.|切断しました。再接続で再開。|연결 해제. 재연결하여 계속하세요.
按行驶顺序显示各段时间差。点击弯道查看详情。|In driving order. Select a corner for details.|En orden de pista. Pulsa una curva.|In Fahrtrichtung. Kurve für Details wählen.|走行順。コーナーを選択。|주행 순서. 코너를 선택하세요.
选择有效参考圈后可解锁建议。|Choose a valid reference for tips.|Elige una referencia válida.|Gültige Referenz wählen.|有効な基準を選択。|유효 기준 랩을 선택하세요.
未检测到弯道。|No corners found.|Sin curvas.|Keine Kurven.|検出なし。|코너 미감지.
该圈没有可识别的弯道|No corners found|Sin curvas|Keine Kurven|検出なし|코너 미감지
删除本圈？|Delete lap?|¿Borrar vuelta?|Runde löschen?|削除しますか？|랩을 삭제할까요?
将从本机删除第 # 圈和对应遥测，操作无法撤销。|Permanently remove lap # and its telemetry from this device.|Se borrará la vuelta # y sus datos para siempre.|Runde # mit Telemetrie endgültig löschen.|# 周目とデータを完全に削除。|#랩과 데이터를 영구 삭제합니다.
确认删除|Delete|Eliminar|Löschen|削除|삭제
无法删除本机记录|Delete failed|Error al borrar|Löschen fehlgeschlagen|削除失敗|삭제 실패
当前浏览器不支持全屏|Fullscreen unavailable|Pantalla completa no disponible|Kein Vollbild|全画面非対応|전체 화면 미지원
当前浏览器没有可用语音。|Voice unavailable.|Sin voz.|Keine Stimme.|音声非対応。|음성 없음.
当前不能持久保存圈速，可以导出 JSON。|Storage unavailable. Export JSON.|Sin almacenamiento. Exporta JSON.|Speichern nicht möglich. JSON exportieren.|保存不可。JSON 出力を。|저장 불가. JSON 내보내기.
当前浏览器无法保存偏好。|Cannot save preferences.|No se puede guardar.|Speichern nicht möglich.|設定保存不可。|설정 저장 불가.
缺少有效的赛道或车型。|Invalid track or car.|Pista o coche inválido.|Strecke oder Auto ungültig.|コースか車種が無効。|트랙 또는 차량 오류.
每圈需要 80 至 110000 个采样点。|Need 80–110000 samples per lap.|Se necesitan 80–110000 muestras.|80–110000 Messpunkte nötig.|80～110000 点が必要。|80~110000개 샘플 필요.
遥测值超出范围，请检查单位和列名。|Out of range. Check units and headers.|Fuera de rango. Revisa unidades.|Wertebereich prüfen.|値と単位を確認。|값과 단위를 확인하세요.
圈内采样顺序错误或数据中断。请导入单个完整圈。|Out of order or missing data. Import a full lap.|Datos desordenados o incompletos.|Datenlücke oder falsche Reihenfolge.|順序や欠損を確認。|샘플 순서 또는 누락 오류.
数据没有覆盖起终点，请完成一整圈。|Missing start or finish.|Falta inicio o fin.|Start oder Ziel fehlt.|未完走。|출발 또는 도착 누락.
圈速与采样时间不符。|Lap and sample times differ.|Tiempos incompatibles.|Zeiten weichen ab.|タイム不一致。|시간 불일치.
赛道长度异常。|Invalid distance.|Distancia inválida.|Distanz ungültig.|距離が無効。|거리 오류.
没有读取到数据。|No data.|Sin datos.|Keine Daten.|データなし。|데이터 없음.
CSV 列名不匹配，请使用示例模板。|Use the CSV template headers.|Usa la cabecera CSV de ejemplo.|CSV-Vorlage verwenden.|CSV 見本の見出しを使用。|CSV 양식 헤더 사용.
JSON 无法解析，请使用 DTR 导出的单圈数据。|Invalid JSON. Use a DTR export.|JSON inválido. Usa DTR.|Ungültiges JSON. DTR-Export verwenden.|DTR JSON を使用。|DTR JSON 사용.
不支持该 JSON 文件，请使用 DTR 导出的圈速。|Use a DTR JSON export.|Usa JSON de DTR.|DTR-JSON verwenden.|DTR JSON を使用。|DTR JSON 사용.
采集诊断|Input check|Diagnóstico|Eingabetest|入力テスト|입력 진단
仅显示来自本机 ACC 的实时读数。轻踩踏板并转动方向盘，观察数值是否变化。|Live ACC only. Move the wheel and pedals and watch the values.|Solo ACC en vivo. Mueve el volante y los pedales y comprueba los valores.|Nur ACC live. Lenkrad und Pedale bewegen und Werte prüfen.|ACC 実測のみ。ハンドルとペダルを操作し変化を確認。|실제 ACC만 표시. 휠과 페달을 움직여 값을 확인하세요.
当前值|Current|Actual|Aktuell|現在値|현재값
峰值|Peak|Máximo|Maximum|最大値|최댓값
已接收采样|Samples|Muestras|Messpunkte|サンプル|샘플
无实时数据|No live data|Sin datos en vivo|Keine Live-Daten|実測なし|실시간 데이터 없음
设定值与介入信号分开显示。零值不能证明该车型支持此项。|Settings and activity are separate. Zero alone does not confirm support.|Ajustes y actividad separados. Cero no confirma compatibilidad.|Stufen und Eingriffe getrennt. Null bestätigt keine Unterstützung.|設定と介入は別表示。ゼロでは対応を判断できません。|설정과 개입은 별도입니다. 0만으로 지원 여부를 알 수 없습니다.
无法读写本地记录|Local storage unavailable|Almacenamiento no disponible|Lokaler Speicher nicht verfügbar|保存先にアクセスできません|로컬 저장소 사용 불가
存档损坏或格式错误|Invalid or damaged save|Archivo no válido o dañado|Spielstand fehlerhaft|無効または破損したデータ|손상되었거나 잘못된 파일
记录保存在这台电脑的 DTR 文件夹。|Saved in the DTR folder on this PC.|Se guarda en la carpeta DTR de este PC.|Im DTR-Ordner dieses PCs gespeichert.|この PC の DTR フォルダーに保存。|이 PC의 DTR 폴더에 저장됩니다.
有存档未能读取，原文件已保留。|Some records could not be read. Originals kept.|Algunos datos no se pudieron leer. Originales conservados.|Einige Daten nicht lesbar. Originale behalten.|読めない記録があります。元のファイルは保持。|일부 기록 읽기 실패. 원본을 유지합니다.
处理中|Working|Procesando|Verarbeitung|処理中|처리 중
添加到桌面|Install web app|Instalar app web|Web-App installieren|デスクトップに追加|웹 앱 설치
实时采集需要在 Windows 打开 DTR 采集程序。网页应用支持导入和复盘。|Run the DTR recorder on Windows for live data. The web app can import and analyze laps.|Abre el grabador de Windows para datos en vivo. La web importa y analiza vueltas.|Live-Daten erfordern den Windows-Rekorder. Die Web-App importiert und analysiert Runden.|ライブ記録には Windows の DTR が必要です。ウェブ版では取込と分析が可能。|실시간 기록은 Windows DTR 기록기가 필요합니다. 웹에서 가져오기와 분석이 가능합니다.
在 Chrome 或 Edge 菜单中选择将此网站安装为应用。如果没有安装选项，可创建桌面快捷方式。|Install this site as an app in the Chrome or Edge menu, or create a desktop shortcut.|Instala este sitio como aplicación desde Chrome o Edge o crea un acceso directo.|In Chrome oder Edge als App installieren oder eine Verknüpfung erstellen.|Chrome または Edge のメニューでアプリとしてインストールするかショートカットを作成。|Chrome 또는 Edge 메뉴에서 앱으로 설치하거나 바로가기를 만드세요.
安装网页应用支持离线复盘，实时遥测仍需要本机采集程序。|The web app supports offline review. Live capture needs the local recorder.|Análisis sin conexión. En vivo se necesita el grabador local.|Offline-Analyse möglich. Live-Daten benötigen den lokalen Rekorder.|オフライン分析対応。ライブ計測には記録アプリが必要。|오프라인 분석 지원. 실시간 계측은 로컬 기록기가 필요합니다.
新手引导|Quick start|Primeros pasos|Erste Schritte|はじめての方へ|시작 안내
导出数据|Export|Exportar|Exportieren|書き出し|내보내기
清理记录|Clean up|Limpieza|Aufräumen|整理|기록 정리
跳过引导|Skip guide|Omitir guía|Überspringen|スキップ|건너뛰기
完成引导|Finish|Terminar|Fertig|完了|완료
上一步|Back|Atrás|Zurück|戻る|이전
下一步|Next|Siguiente|Weiter|次へ|다음
管理数据|Manage data|Gestionar datos|Daten verwalten|データ管理|데이터 관리
筛选记录|Filter laps|Filtrar vueltas|Runden filtern|絞り込み|기록 필터
全部记录|All saved laps|Todas las vueltas|Alle Runden|すべての記録|저장된 모든 랩
本次练习|This session|Esta sesión|Diese Sitzung|このセッション|현재 세션
导入的记录|Imported laps|Vueltas importadas|Importierte Runden|読み込んだ記録|가져온 랩
全选|Select all|Seleccionar todo|Alle auswählen|すべて選択|전체 선택
没有符合条件的记录。|No matching laps.|No hay vueltas coincidentes.|Keine passenden Runden.|該当する記録はありません。|일치하는 랩이 없습니다.
还没有本地记录|No saved laps yet|Aún no hay vueltas|Noch keine Runden|保存した記録はありません|저장된 랩이 없습니다
已选 # / #|Selected # / #|Selección # / #|Auswahl # / #|選択中 # / #|선택 # / #
删除所选|Delete selected|Eliminar selección|Auswahl löschen|選択を削除|선택 삭제
导出所选|Export selected|Exportar selección|Auswahl exportieren|選択を書き出す|선택 내보내기
确认删除 # 圈？|Delete the selected laps (#)?|¿Eliminar la selección (#)?|Ausgewählte Runden löschen (#)?|選択した # 周を削除しますか？|선택한 #개 랩을 삭제할까요?
已删除 # 圈|Deleted laps · #|Vueltas eliminadas · #|Gelöschte Runden · #|# 周削除しました|#개 랩 삭제 완료
删除失败 # 圈|Could not delete # laps|Error al eliminar # vueltas|# Runden nicht gelöscht|削除失敗 · # 周|#개 랩 삭제 실패
无法导出，请减少所选圈数后重试。|Export failed. Select fewer laps and try again.|Error al exportar. Selecciona menos vueltas.|Export fehlgeschlagen. Wähle weniger Runden aus.|書き出せません。選択する周回数を減らしてください。|내보내기에 실패했습니다. 랩을 적게 선택해 보세요.
记录自动保存在本机，右上角可随时重看引导。|Laps save on this device. Reopen the guide at the top right.|Se guarda en este dispositivo. Vuelve a abrir la guía arriba a la derecha.|Die Daten bleiben hier. Die Anleitung findest du oben rechts.|記録はこの端末に自動保存されます。右上から再表示できます。|이 기기에 자동 저장됩니다. 오른쪽 위에서 안내를 다시 열 수 있습니다.
在「圈速记录」打开「管理数据」，勾选要带走的圈，点「导出所选」。换设备时导入这个 .dtr 文件。单圈也可在曲线下方导出 JSON 或 CSV。|Open Manage data in Lap history. Check laps and choose Export selected. Import the .dtr file on another device. Export a single lap as JSON or CSV below the chart.|En Historial abre Gestionar datos. Marca las vueltas y pulsa Exportar selección. Importa el .dtr en otro dispositivo. Bajo el gráfico puedes exportar una vuelta en JSON o CSV.|Öffne im Verlauf Daten verwalten. Wähle Runden und dann Auswahl exportieren. Importiere die .dtr-Datei auf dem neuen Gerät. Unter dem Diagramm kannst du einzelne Runden als JSON oder CSV speichern.|「ラップ履歴」の「データ管理」で周回をチェックし「選択を書き出す」を押します。別の端末で .dtr を読み込めます。グラフ下では単周 JSON か CSV も保存できます。|랩 기록에서 데이터 관리를 열고 랩을 고른 뒤 선택 내보내기를 누르세요. 새 기기에서 .dtr 파일을 가져오세요. 그래프 아래에서 한 랩을 JSON이나 CSV로 저장할 수도 있습니다.
打开「管理数据」，筛选本次练习或无效圈，勾选后点「删除所选」。确认前可以先导出备份。已下载的文件不受影响。|Open Manage data, filter by session or invalid laps and check the laps to remove. Choose Delete selected. You can back up before confirming. Downloaded files stay intact.|En Gestionar datos, filtra por sesión o vueltas inválidas. Marca las vueltas y pulsa Eliminar selección. Puedes exportar antes de confirmar. Se conservan las descargas.|Filtere in Daten verwalten nach Sitzung oder ungültigen Runden. Markiere die Runden und wähle Auswahl löschen. Vor der Bestätigung kannst du eine Kopie sichern. Downloads bleiben erhalten.|「データ管理」でセッションや無効周を絞り込み、チェックして「選択を削除」を押します。確定前にバックアップが可能です。ダウンロード済みファイルは残ります。|데이터 관리에서 세션이나 무효 랩을 필터링한 뒤 랩을 체크하고 선택 삭제를 누르세요. 확인 전에 백업할 수 있습니다. 다운로드한 파일은 지워지지 않습니다.
将删除所选圈的本地记录、遥测和笔记。此操作无法撤销，已导出的文件不受影响。|This removes selected laps, telemetry and notes from this device. You cannot undo it. Exported files are unaffected.|Se borrarán vueltas, telemetría y notas locales. No se puede deshacer. Las copias exportadas se conservan.|Runden, Telemetrie und Notizen werden lokal unwiderruflich gelöscht. Exportierte Dateien bleiben erhalten.|選んだ周回、テレメトリー、メモを端末から削除します。元に戻せません。書き出したファイルは残ります。|선택한 랩과 텔레메트리, 메모를 기기에서 삭제합니다. 취소할 수 없으며 내보낸 파일은 유지됩니다.
.dtr 备份包含所选圈的遥测和笔记，未加密。请妥善保管。|The .dtr backup includes selected telemetry and notes. It is unencrypted. Keep it private.|La copia .dtr incluye telemetría y notas sin cifrar. Guárdala en un lugar seguro.|Die .dtr-Datei enthält Telemetrie und Notizen im Klartext. Bewahre sie sicher auf.|.dtr には選択した計測値とメモが入ります。暗号化されないため安全に保管してください。|.dtr 백업에 선택한 랩과 메모가 포함됩니다. 암호화되지 않으므로 안전하게 보관하세요.
用 .dtr 迁移多圈记录和笔记，或多选单圈 JSON 和模板 CSV。重复的圈会自动跳过。成绩汇总表不含遥测，无法导入。|Use .dtr for laps and notes, or select multiple single-lap JSON or CSV files. Duplicates are skipped. Session reports contain no telemetry and cannot be imported.|Usa .dtr para vueltas y notas o elige varios JSON o CSV por vuelta. Se omiten duplicados. El resumen no contiene telemetría y no se puede importar.|Importiere .dtr für Runden und Notizen oder mehrere Einzelrunden als JSON oder CSV. Duplikate werden übersprungen. Berichte enthalten keine Telemetrie und sind nicht importierbar.|.dtr で周回とメモを移行できます。単周 JSON や CSV は複数選択が可能。重複は除外します。集計表には計測データがなく、読み込めません。|.dtr 파일로 랩과 메모를 옮기거나 단일 랩 JSON, CSV 파일을 여러 개 선택하세요. 중복은 건너뜁니다. 결과 요약표는 가져올 수 없습니다.
这是旧版加密存档。请在旧版导出单圈 JSON，再导入这里。|This legacy backup is encrypted. Export laps as JSON in the old version and import them here.|Copia antigua cifrada. Exporta las vueltas en JSON desde la versión anterior e impórtalas aquí.|Diese ältere Datei ist verschlüsselt. Exportiere die Runden in der alten Version als JSON und importiere sie hier.|旧版の暗号化された記録です。旧版で単周 JSON を書き出し、ここで読み込んでください。|암호화된 이전 백업입니다. 이전 버전에서 JSON으로 내보낸 후 가져오세요.
JSON 包含笔记，CSV 适合表格分析。要备份多圈，请在「管理数据」中勾选并导出。|JSON includes notes. CSV is for spreadsheets. Use Manage data to export several laps.|JSON incluye notas. Usa CSV para hojas de cálculo y Gestionar datos para exportar varias vueltas.|JSON enthält Notizen. CSV eignet sich für Tabellen. Mehrere Runden kannst du unter Daten verwalten exportieren.|JSON はメモ付き、CSV は表計算用です。複数周は「データ管理」から書き出せます。|JSON에는 메모가 포함됩니다. CSV는 표 분석용입니다. 여러 랩은 데이터 관리에서 내보내세요.
网页和桌面版分别保存在本机。换设备时请导入 .dtr 备份。|Web and desktop save separately on this device. Import a .dtr backup to move your laps.|La web y la app guardan por separado. Importa un .dtr para trasladar tus vueltas.|Web und Desktop speichern getrennt. Übertrage Runden mit einer .dtr-Datei.|ウェブ版とアプリ版はそれぞれ端末に保存します。移行には .dtr を使います。|웹과 앱은 따로 저장됩니다. 기기 변경 시 .dtr 백업을 가져오세요.
离线复盘|Offline review|Análisis sin conexión|Offline-Analyse|オフライン分析|오프라인 분석
本机采集程序可读取 ACC 实时遥测。安装包尚未签名，若浏览器拦截，请勿继续运行。|The recorder reads live ACC data. The installer is unsigned. Do not run it if your browser blocks it.|El programa lee datos de ACC en vivo. El instalador no está firmado. No lo ejecutes si el navegador lo bloquea.|Der Rekorder liest ACC-Livedaten. Der Installer ist unsigniert. Bei einer Browserwarnung nicht ausführen.|ACC のライブデータを読み取ります。インストーラーは未署名です。ブラウザにブロックされた場合は実行しないでください。|로컬 기록기는 ACC 실시간 데이터를 읽습니다. 설치 파일은 서명되지 않았습니다. 브라우저에서 차단하면 실행하지 마세요.
`
const countries={'意大利':'IT','比利时':'BE','西班牙':'ES','英国':'GB','匈牙利':'HU','德国':'DE','法国':'FR','荷兰':'NL','澳大利亚':'AU','日本':'JP','南非':'ZA','美国':'US','奥地利':'AT'}
export const rows=catalog.trim().split('\n').filter(Boolean).map(r=>r.split('|'))
const quote=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')
const dicts=new Map()
function create(locale){
 const index=languages.findIndex(r=>r[0]===locale), names=new Intl.DisplayNames([locale],{type:'region'})
 const phrases=new Map(rows.map(r=>[r[0],r[index]]))
 for(const t of tracks)phrases.set(t.cn,t.en)
 for(const [country,code] of Object.entries(countries))phrases.set(country,names.of(code))
 const keys=[...phrases.keys()].sort((a,b)=>b.length-a.length)
 const expr=new RegExp(keys.map(k=>quote(k).replaceAll('#','(?:\\d+(?:\\.\\d+)?)')).join('|'),'gu')
 const patterns=keys.filter(k=>k.includes('#')).map(k=>[new RegExp('^'+quote(k).replaceAll('#','(\\d+(?:\\.\\d+)?)')+'$','u'),phrases.get(k)])
 function sub(s){
  if(phrases.has(s))return phrases.get(s)
  for(const [re,val] of patterns){
   let match=s.match(re),i=1
   if(match)return val.replaceAll('#',()=>match[i++])
  }
  return s
 }
 return s=>s.replace(expr,sub).replace(/。/g,locale==='ja'?'。':'.')
}
export function T(s,locale=lang){
 if(!s||locale==='zh-CN'||!/[\u3400-\u9fff]/.test(s))return s
 if(!dicts.has(locale))dicts.set(locale,create(locale))
 return dicts.get(locale)(s)
}
export function initLanguages(onchange){
 const select=document.getElementById('language')
 const memo=new WeakMap(), attrs=['title','aria-label','placeholder']
 for(const [id,label] of languages)select.add(new Option(label,id,false,lang===id))
 function set(node,attr){
  let s=attr?node.getAttribute(attr):node.data
  if(!s)return
  const known=memo.get(node)||{}, pair=known[attr]
  if(pair&&pair[1]===s){if(pair[2]===lang)return;s=pair[0]}
  if(!/[\u3400-\u9fff]/.test(s))return
  const next=T(s)
  known[attr]=[s,next,lang];memo.set(node,known)
  if(pair?.[1]!==next||s!==next){
   if(attr)node.setAttribute(attr,next)
   else node.data=next
  }
 }
 function apply(node){
  if(node.nodeType===3){set(node,'');return}
  if(node.nodeType!==1||node===select||node.matches('script,style,svg,code,noscript,[translate=no]'))return
  for(const key of attrs)if(node.hasAttribute(key))set(node,key)
  if(!node.matches('textarea,input'))for(const child of node.childNodes)apply(child)
 }
 const observer=new MutationObserver(entries=>{
  if(lang==='zh-CN')return
  for(const entry of entries){
   if(entry.type==='attributes')set(entry.target,entry.attributeName)
   else if(entry.type==='characterData')set(entry.target,'')
   else for(const node of entry.addedNodes)apply(node)
  }
 })
 function sync(){
  observer.disconnect()
  document.documentElement.lang=lang
  document.title='DOWN TO TOP RACING · DTR '+releaseLabel+' | ACC '+(lang==='zh-CN'?'赛车遥测':T('实时遥测'))
  apply(document.body)
  observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:attrs,characterData:true})
 }
 select.onchange=()=>{
  lang=select.value
  try{localStorage.setItem('dtr-language',lang)}catch{}
  sync()
  onchange()
 }
 sync()
}
