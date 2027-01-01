LESSONS["jwt"] = [
    ["Dùng JWT", "Using JWT", [
      ["Bên trong có gì", "What's inside",
        "Tự làm một token bằng module có sẵn của Node.js để hiểu cấu tạo. Dự án thật thì dùng thư viện.",
        "Build a token with Node.js's own modules to see how it works. Use a library in real projects.",
        [[`import { createHmac } from 'node:crypto';

const b64 = (v) => Buffer.from(JSON.stringify(v)).toString('base64url');
const head = b64({ alg: 'HS256', typ: 'JWT' });
const body = b64({ sub: 'user-42', exp: 1900000000 });
const sign = createHmac('sha256', 'demo-secret').update(\`\${head}.\${body}\`).digest('base64url');

const token = \`\${head}.\${body}.\${sign}\`;
console.log(token);

// anyone can read the contents without the secret
console.log(Buffer.from(token.split('.')[1], 'base64url').toString());`, "", "js"]]],
      ["Tạo và kiểm tra bằng thư viện", "Creating and checking with a library",
        "Thư viện `jose` chạy trên Node.js, Bun, Deno và trình duyệt. Dòng `algorithms` là dòng quan trọng nhất.",
        "The `jose` library runs on Node.js, Bun, Deno and browsers. The `algorithms` line matters most.",
        [[`import { SignJWT, jwtVerify } from 'jose';

const key = new TextEncoder().encode(process.env.JWT_SECRET); // 32+ random bytes

export const issue = (userId) =>
  new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(userId)
    .setIssuer('my-app')
    .setExpirationTime('15m')
    .sign(key);

export async function check(token) {
  const { payload } = await jwtVerify(token, key, {
    algorithms: ['HS256'],
    issuer: 'my-app',
  });
  return payload.sub;
}`, "", "js"]]],
      ["Tạo khóa bí mật", "Making the secret",
        "Đừng dùng mật khẩu tự nghĩ, kẻ xấu đoán được. Cất khóa trong biến môi trường.",
        "Don't use a password you made up; attackers can guess it. Keep the key in an environment variable.",
        [[`openssl rand -base64 32`, "", "sh"]]],
      ["Chọn thuật toán", "Choosing the algorithm",
        "Một server vừa ký vừa kiểm tra thì HS256 là đủ. Nhiều bên cùng kiểm tra thì dùng cặp khóa.",
        "HS256 is enough when one server both signs and checks. Use a key pair when several parties check.",
        [[`HS256   one shared secret         same server signs and checks
RS256   private + public key      widely supported, large tokens
ES256   private + public key      smaller tokens
none    no signature              always reject`, "", "text"]]]
    ]]
];
