import { Body, Controller, Get, Patch, Req, UseGuards } from "@nestjs/common";
import { ProfileService } from "../service/profile.service";
import { AuthGuard } from "@nestjs/passport";
import { UpdateProfileDto } from "../dto/update-profile.dto";
import { JwtAuthGuard } from "../../guards/jwt-auth.guard";

@Controller("profile")
@UseGuards(JwtAuthGuard)
export class ProfileController {
    constructor(private readonly service: ProfileService) {}

    @Get("me")
    getMyProfile(@Req() req: any) {
        const userId: number = req.user.id;
        return this.service.getMe(userId);
    }

    @Patch("me")
    updateMyProfile(@Req() req: any, @Body() dto: UpdateProfileDto) {
        const userId: number = req.user.id;
        return this.service.updateMe(userId, dto);
    }
}