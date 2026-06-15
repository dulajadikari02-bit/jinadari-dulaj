package com.jinadari.media_service.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/media")
@CrossOrigin("*")
public class MediaController {


    private static final String UPLOAD_DIR = System.getProperty("user.dir") + "/uploads/";

    @PostMapping("/upload")
    public ResponseEntity<List<String>> uploadImages(@RequestParam("files") MultipartFile[] files) {
        List<String> imageUrls = new ArrayList<>();

        try {

            File directory = new File(UPLOAD_DIR);
            if (!directory.exists()) {
                directory.mkdirs();
            }


            for (MultipartFile file : files) {
                if (!file.isEmpty()) {

                    String originalFilename = file.getOriginalFilename();
                    String uniqueFilename = UUID.randomUUID().toString() + "_" + originalFilename;

                    Path path = Paths.get(UPLOAD_DIR + uniqueFilename);
                    Files.write(path, file.getBytes());


                    String fileDownloadUrl = "http://localhost:5006/api/media/files/" + uniqueFilename;
                    imageUrls.add(fileDownloadUrl);
                }
            }

            return ResponseEntity.ok(imageUrls);

        } catch (IOException e) {
            return ResponseEntity.status(500).build();
        }
    }


    @GetMapping("/files/{filename:.+}")
    public ResponseEntity<org.springframework.core.io.Resource> getFile(@PathVariable String filename) throws IOException {
        Path path = Paths.get(UPLOAD_DIR + filename);
        org.springframework.core.io.Resource resource = new org.springframework.core.io.Resource() {

            @Override public boolean exists() { return Files.exists(path); }
            @Override public File getFile() throws IOException { return path.toFile(); }

            @Override public java.net.URL getURL() throws IOException { return path.toUri().toURL(); }
            @Override public java.net.URI getURI() throws IOException { return path.toUri(); }
            @Override public String getFilename() { return filename; }
            @Override public long contentLength() throws IOException { return Files.size(path); }
            @Override public long lastModified() throws IOException { return Files.getLastModifiedTime(path).toMillis(); }
            @Override public org.springframework.core.io.Resource createRelative(String relativePath) { return null; }
            @Override public String getDescription() { return "file"; }
            @Override public java.io.InputStream getInputStream() throws IOException { return Files.newInputStream(path); }
        };

        return ResponseEntity.ok()
                .header(org.springframework.http.HttpHeaders.CONTENT_TYPE, Files.probeContentType(path))
                .body(resource);
    }
}
