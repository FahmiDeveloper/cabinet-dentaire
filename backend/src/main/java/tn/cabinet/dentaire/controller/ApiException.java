package tn.cabinet.dentaire.controller;

public final class ApiException {
    private ApiException() {}
    public static class NotFound extends RuntimeException { public NotFound(String m) { super(m); } }
    public static class BadRequest extends RuntimeException { public BadRequest(String m) { super(m); } }
}
