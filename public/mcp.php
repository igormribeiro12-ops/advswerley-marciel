<?php
declare(strict_types=1);
ini_set('display_errors', '0');

const SITE = 'https://werleymarcieladvocacia.com';
const PHONE = '5594992573901';
const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];

header('Cache-Control: no-store');

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method !== 'POST') {
    header('Allow: POST');
    http_response_code(405);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"error":"Use POST (MCP Streamable HTTP). Server card: ' . SITE . '/.well-known/mcp/server-card.json"}';
    exit;
}

$raw = (string) file_get_contents('php://input', false, null, 0, 65536);
$req = json_decode($raw, true);

function reply($payload, int $status = 200): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function rpc_error($id, int $code, string $message): array
{
    return ['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]];
}

function office(): array
{
    return [
        'name' => 'Werley Maciel Advocacia & Assessoria',
        'type' => 'Escritório de advocacia (LegalService)',
        'lawyer' => 'Dr. Werley Maciel',
        'oab' => 'OAB/PA 21.915',
        'phone' => '+55 94 99257-3901',
        'whatsapp' => 'https://wa.me/' . PHONE,
        'email' => 'wmadvocaciaassessoria@gmail.com',
        'instagram' => 'https://www.instagram.com/werleymaciel.advocacia/',
        'address' => 'Av. Carajás, nº 196, Qd. 28, Lt. 08, Vale dos Sonhos, Canaã dos Carajás/PA, CEP 68350-373, Brasil',
        'map' => 'https://maps.app.goo.gl/GFBWAK5RQNuDRz9u6',
        'hours' => 'Segunda a sexta, 08:00–12:00 e 14:00–18:00 (horário de Brasília, UTC−3)',
        'parking' => 'Estacionamento próprio',
        'pages' => [
            'about' => SITE . '/sobre',
            'contact' => SITE . '/contato',
            'terms' => SITE . '/termos',
            'privacy' => SITE . '/privacidade',
        ],
        'notice' => 'Conteúdo informativo. Não constitui consulta jurídica; o envio de mensagem não estabelece relação cliente-advogado.',
    ];
}

function areas(): array
{
    return [
        ['Direito Civil', 'Contratos, indenizações por danos materiais e morais, cobranças e execuções, relações de consumo, mediação e acordos.'],
        ['Direito Trabalhista', 'Verbas rescisórias, FGTS, vínculo empregatício, horas extras, acidente de trabalho, assédio moral, audiências e acordos.'],
        ['Direito de Família e Sucessões', 'Divórcio, guarda e convivência, pensão alimentícia, união estável, inventário, testamentos e planejamento sucessório.'],
        ['Direito Criminal', 'Inquéritos e depoimentos, audiências de custódia, liberdade provisória e habeas corpus, defesa em ações penais, recursos e execução penal.'],
        ['Direito Previdenciário', 'Aposentadorias, auxílio-doença, aposentadoria por invalidez, pensão por morte, BPC/LOAS, salário-maternidade e revisões do INSS.'],
        ['Direito Empresarial', 'Contratos empresariais, abertura e alteração de empresas, questões societárias, recuperação de créditos e consultoria preventiva.'],
        ['Direito Imobiliário', 'Compra e venda, análise documental de imóveis, locação e despejo, regularização e registro, usucapião e distratos.'],
    ];
}

function fold(string $s): string
{
    $s = mb_strtolower($s, 'UTF-8');
    return strtr($s, ['á' => 'a', 'à' => 'a', 'â' => 'a', 'ã' => 'a', 'é' => 'e', 'ê' => 'e', 'í' => 'i', 'ó' => 'o', 'ô' => 'o', 'õ' => 'o', 'ú' => 'u', 'ç' => 'c']);
}

function tools(): array
{
    $ro = ['readOnlyHint' => true, 'openWorldHint' => false];
    return [
        [
            'name' => 'get_office_info',
            'title' => 'Office information',
            'description' => 'Get contact details, address, opening hours and responsible lawyer of Werley Maciel Advocacia, a law firm in Canaã dos Carajás, Pará, Brazil.',
            'inputSchema' => ['type' => 'object', 'properties' => new stdClass()],
            'annotations' => $ro,
        ],
        [
            'name' => 'list_practice_areas',
            'title' => 'Practice areas',
            'description' => 'List the legal practice areas of Werley Maciel Advocacia (civil, labor, family and inheritance, criminal, social security, business, real estate). Optionally filter by a keyword.',
            'inputSchema' => ['type' => 'object', 'properties' => ['query' => ['type' => 'string', 'description' => 'Optional keyword to filter areas, e.g. "trabalhista" or "família".']]],
            'annotations' => $ro,
        ],
        [
            'name' => 'get_whatsapp_contact_link',
            'title' => 'WhatsApp contact link',
            'description' => 'Build a WhatsApp link (wa.me) to contact the Werley Maciel Advocacia office, with an optional pre-filled message. It only returns the link; it does not send anything.',
            'inputSchema' => ['type' => 'object', 'properties' => ['message' => ['type' => 'string', 'maxLength' => 500, 'description' => 'Optional message in Portuguese to pre-fill in WhatsApp.']]],
            'annotations' => $ro,
        ],
    ];
}

function call_tool(string $name, array $args): ?array
{
    $office = office();
    switch ($name) {
        case 'get_office_info':
            $data = $office;
            break;
        case 'list_practice_areas':
            $q = isset($args['query']) && is_string($args['query']) ? fold(trim($args['query'])) : '';
            $list = [];
            foreach (areas() as $a) {
                if ($q === '' || strpos(fold($a[0] . ' ' . $a[1]), $q) !== false) {
                    $list[] = ['area' => $a[0], 'summary' => $a[1]];
                }
            }
            $data = ['areas' => $list, 'details' => SITE . '/#atuacao', 'notice' => $office['notice']];
            break;
        case 'get_whatsapp_contact_link':
            $msg = isset($args['message']) && is_string($args['message']) && trim($args['message']) !== ''
                ? mb_substr($args['message'], 0, 500, 'UTF-8')
                : 'Olá, gostaria de falar com o escritório de advocacia.';
            $data = ['url' => 'https://wa.me/' . PHONE . '?text=' . rawurlencode($msg), 'hours' => $office['hours'], 'notice' => $office['notice']];
            break;
        default:
            return null;
    }
    return [
        'content' => [['type' => 'text', 'text' => json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]],
        'structuredContent' => $data,
        'isError' => false,
    ];
}

function handle($msg): ?array
{
    if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0' || !isset($msg['method']) || !is_string($msg['method'])) {
        return rpc_error($msg['id'] ?? null, -32600, 'Invalid Request');
    }
    $isNotification = !array_key_exists('id', $msg);
    $id = $msg['id'] ?? null;
    $params = isset($msg['params']) && is_array($msg['params']) ? $msg['params'] : [];
    if ($isNotification) {
        return null;
    }
    switch ($msg['method']) {
        case 'initialize':
            $asked = $params['protocolVersion'] ?? '';
            $version = in_array($asked, VERSIONS, true) ? $asked : VERSIONS[0];
            return ['jsonrpc' => '2.0', 'id' => $id, 'result' => [
                'protocolVersion' => $version,
                'capabilities' => ['tools' => ['listChanged' => false]],
                'serverInfo' => ['name' => 'werleymarcieladvocacia', 'title' => 'Werley Maciel Advocacia', 'version' => '1.0.0', 'websiteUrl' => SITE . '/'],
                'instructions' => 'Read-only information about the law firm Werley Maciel Advocacia (Canaã dos Carajás – PA, Brazil). Content is informational and is not legal advice. Contact happens through the official channels returned by the tools.',
            ]];
        case 'ping':
            return ['jsonrpc' => '2.0', 'id' => $id, 'result' => new stdClass()];
        case 'tools/list':
            return ['jsonrpc' => '2.0', 'id' => $id, 'result' => ['tools' => tools()]];
        case 'tools/call':
            $name = isset($params['name']) && is_string($params['name']) ? $params['name'] : '';
            $args = isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : [];
            $result = call_tool($name, $args);
            if ($result === null) {
                return rpc_error($id, -32602, 'Unknown tool: ' . substr($name, 0, 64));
            }
            return ['jsonrpc' => '2.0', 'id' => $id, 'result' => $result];
        default:
            return rpc_error($id, -32601, 'Method not found');
    }
}

if (!is_array($req)) {
    reply(rpc_error(null, -32700, 'Parse error'), 400);
}

$isBatch = array_keys($req) === range(0, count($req) - 1) && count($req) > 0;
if ($isBatch) {
    $out = [];
    foreach (array_slice($req, 0, 20) as $m) {
        $r = handle($m);
        if ($r !== null) {
            $out[] = $r;
        }
    }
    if (!$out) {
        http_response_code(202);
        exit;
    }
    reply($out);
}

$r = handle($req);
if ($r === null) {
    http_response_code(202);
    exit;
}
reply($r);
