export class AppResponse {
  static ok(res, data) {
    res.status(200).json({ data });
  }

  static created(res, data) {
    res.status(201).json({ data });
  }

  static message(res, message, status = 200) {
    res.status(status).json({ message });
  }

  static paginated(res, data, meta) {
    res.status(200).json({ data, meta });
  }
}
