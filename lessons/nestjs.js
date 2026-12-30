LESSONS["nestjs"] = [
    ["Dùng NestJS", "Using NestJS", [
      ["Module, controller, service", "Modules, controllers, services",
        "Controller nhận request, service chứa logic, module khai báo ai dùng được gì. Nest tự tạo và truyền service qua constructor.",
        "Controllers take requests, services hold logic and modules declare what's available. Nest creates services and passes them through constructors.",
        [[`@Injectable()
export class UsersService {
  private users = new Map<string, User>();
  find(id: string) {
    const user = this.users.get(id);
    if (!user) throw new NotFoundException();
    return user;
  }
}

@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}
  @Get(":id") find(@Param("id") id: string) { return this.users.find(id); }
}

@Module({ controllers: [UsersController], providers: [UsersService] })
export class UsersModule {}`, ""]]],
      ["DTO và ValidationPipe", "DTOs and ValidationPipe",
        "`ValidationPipe` kiểm tra body theo decorator trên DTO. `whitelist` bỏ các trường không khai báo.",
        "`ValidationPipe` checks bodies against decorators on the DTO. `whitelist` strips undeclared fields.",
        [[`export class CreateUserDto {
  @IsEmail() email: string;
  @IsInt() @Min(13) age: number;
}
// main.ts
app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));`, ""]]],
      ["Guard", "Guards",
        "Guard quyết định request có được vào handler không, hợp cho đăng nhập và phân quyền.",
        "A guard decides whether a request reaches the handler, which suits authentication and roles.",
        [[`@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwt: JwtService) {}
  async canActivate(context: ExecutionContext) {
    const req = context.switchToHttp().getRequest();
    const token = req.headers.authorization?.replace("Bearer ", "");
    try { req.user = await this.jwt.verifyAsync(token); return true; }
    catch { throw new UnauthorizedException(); }
  }
}`, ""]]]
    ]]
];
