<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: http://localhost:5173');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
require_once __DIR__ . '/../config/database.php';
function out($data, int $status=200): never { http_response_code($status); echo json_encode($data); exit; }
function input_data(): array { $v=json_decode(file_get_contents('php://input'),true); return is_array($v)?$v:[]; }
try {
 $pdo=db(); $method=$_SERVER['REQUEST_METHOD']; $id=(int)($_GET['id']??0);
 if($method==='GET') {
   if($id) { $s=$pdo->prepare('SELECT * FROM transactions WHERE id=?'); $s->execute([$id]); $r=$s->fetch(); $r?out($r):out(['error'=>'Record not found'],404); }
   out($pdo->query('SELECT * FROM transactions ORDER BY id DESC')->fetchAll());
 }
 if($method==='POST') {
   $d=input_data(); foreach(["type", "title", "category", "amount"] as $f) if(!isset($d[$f]) || trim((string)$d[$f])==='') out(['error'=>"Missing required field: $f"],422);
   $cols=["type", "title", "category", "amount", "transaction_date", "notes"]; $marks=array_fill(0,count($cols),'?'); $vals=[]; foreach($cols as $c) $vals[]=$d[$c]??null;
   $s=$pdo->prepare('INSERT INTO transactions ('.implode(',',$cols).') VALUES ('.implode(',',$marks).')'); $s->execute($vals);
   out(['message'=>'Created','id'=>(int)$pdo->lastInsertId()],201);
 }
 if($method==='PUT') {
   if(!$id) out(['error'=>'An id is required'],400); $d=input_data(); $sets=[]; $vals=[];
   foreach(["type", "title", "category", "amount", "transaction_date", "notes"] as $f) if(array_key_exists($f,$d)) { $sets[]="$f=?"; $vals[]=$d[$f]; }
   if(!$sets) out(['error'=>'No fields supplied'],422); $vals[]=$id;
   $s=$pdo->prepare('UPDATE transactions SET '.implode(',',$sets).' WHERE id=?'); $s->execute($vals); out(['message'=>'Updated']);
 }
 if($method==='DELETE') { if(!$id) out(['error'=>'An id is required'],400); $s=$pdo->prepare('DELETE FROM transactions WHERE id=?'); $s->execute([$id]); out(['message'=>'Deleted']); }
 out(['error'=>'Method not allowed'],405);
} catch(Throwable $e) { out(['error'=>'Server error','detail'=>$e->getMessage()],500); }
