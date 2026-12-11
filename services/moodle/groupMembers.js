function groupRows(response) {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.groups)) return response.groups;
  if (response?.groups && typeof response.groups === "object") return [response.groups];
  return response && typeof response === "object" ? [response] : [];
}

function memberId(member) {
  const id = member && typeof member === "object"
    ? member.id ?? member.userid ?? member.userId
    : member;
  if (id === null || id === undefined || String(id).trim() === "") return null;
  return String(id);
}

export function groupMemberIdsFromResponse(response) {
  const ids = new Set();
  for (const row of groupRows(response)) {
    const members = Array.isArray(row?.userids)
      ? row.userids
      : Array.isArray(row?.members) ? row.members : [];
    for (const member of members) {
      const id = memberId(member);
      if (id !== null) ids.add(id);
    }
  }
  return ids;
}
