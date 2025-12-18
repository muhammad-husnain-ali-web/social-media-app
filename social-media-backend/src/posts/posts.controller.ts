import { Controller, Get, Post, Body, UseGuards, Patch, Param, Delete, Req, UploadedFile, UseInterceptors } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { AuthGuard } from 'src/guards/auth/auth.guard';

import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as path from 'path';

import { Multer } from 'multer';

@UseGuards(AuthGuard)
@Controller('posts')
export class PostsController {
  constructor(private readonly postsService: PostsService) {}

  @Post()
  create(@Req() request: Request, @Body() createPostDto: CreatePostDto) {
    return this.postsService.createPost(createPostDto, request);
  }

  @Get()
  findAll() {
    return this.postsService.getAllPosts();
  }

@Post(':id/like')
async likePost(@Param('id') postId: number, @Req() request: any) {
  return this.postsService.likePost(postId, request.user.id);
}

@Post(':id/comment')
async commentPost(@Param('id') postId: number, @Body() body: { text: string }, @Req() request: any) {
  return this.postsService.commentPost(postId, request.user.id, body.text);
}

@Get('user/:id')
findByUser(@Param('id') userId: number) {
  return this.postsService.getPostsByUser(userId);
}
@Get('userPost')
userPost(@Req() req: any) {
  console.log(req.user.id)
  return this.postsService.getPostsByUser(req.user.id);
}

@Get("timeline")
getTimeline(@Req() req: any) {
  return this.postsService.getTimelinePosts(req.user.id);
}

@Get(':id/comments')
async getComments(@Param('id') postId: number) {
  return this.postsService.getComments(postId);
}


  @Post('/imageUpload')
  @UseInterceptors(
    FileInterceptor('file', {
      storage: diskStorage({
        destination: './uploads',
        filename: (req, file, cb) => {
          const uniqueSuffix =
            Date.now() + '-' + Math.round(Math.random() * 1e9);
          const ext = path.extname(file.originalname);
          cb(null, file.fieldname + '-' + uniqueSuffix + ext);
        },
      }),
    }),
  )
  imageUpload(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
    return this.postsService.imageUpload(file, req)
  }


  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.postsService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePostDto: UpdatePostDto) {
    return this.postsService.update(+id, updatePostDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.postsService.remove(+id);
  }
}
