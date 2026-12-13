package com.campusfix.exception;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
@RestControllerAdvice
public class GlobalExceptionHandler {
    private ProblemDetail p(HttpStatus s, String m) { return ProblemDetail.forStatusAndDetail(s, m); }
    @ExceptionHandler(ResourceNotFoundException.class)
    ProblemDetail notFound(RuntimeException e) { return p(HttpStatus.NOT_FOUND, e.getMessage()); }
    @ExceptionHandler(BadRequestException.class)
    ProblemDetail bad(RuntimeException e) { return p(HttpStatus.BAD_REQUEST, e.getMessage()); }
    @ExceptionHandler(MethodArgumentNotValidException.class)
    ProblemDetail invalid(MethodArgumentNotValidException e) {
        var f = e.getBindingResult().getFieldErrors().get(0);
        return p(HttpStatus.BAD_REQUEST, f.getField() + " " + f.getDefaultMessage());
    }
    @ExceptionHandler(AuthenticationException.class)
    ProblemDetail unauth(Exception e) { return p(HttpStatus.UNAUTHORIZED, "Invalid email or password"); }
    @ExceptionHandler(AccessDeniedException.class)
    ProblemDetail denied(Exception e) { return p(HttpStatus.FORBIDDEN, "Access denied"); }
    @ExceptionHandler(DataIntegrityViolationException.class)
    ProblemDetail conflict(Exception e) { return p(HttpStatus.CONFLICT, "Duplicate or linked data"); }
    @ExceptionHandler(MaxUploadSizeExceededException.class)
    ProblemDetail tooBig(Exception e) { return p(HttpStatus.CONTENT_TOO_LARGE, "Image must be 5 MB or smaller"); }
}
